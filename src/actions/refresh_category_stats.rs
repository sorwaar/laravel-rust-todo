use laravel::db::{self, col, values};

use crate::models::User;

#[derive(db::FromRow)]
struct CategoryCount {
    category_id: i64,
    total: i64,
    completed: i64,
}

pub async fn refresh_category_stats(user: &User) -> laravel::Result<()> {
    let counts: Vec<CategoryCount> = db::table("category_todo as ct")
        .join("todos as t", col("t.id").eq(col("ct.todo_id")))
        .filter(col("t.user_id").eq(user.id))
        .group_by(["ct.category_id"])
        .select((
            "ct.category_id",
            col("*").count().alias("total"),
            db::raw!("sum(case when t.completed then 1 else 0 end)").alias("completed"),
        ))
        .get()
        .await?;

    let uncategorized = db::table("todos")
        .left_join("category_todo", col("category_todo.todo_id").eq(col("todos.id")))
        .filter(col("todos.user_id").eq(user.id) & col("category_todo.todo_id").is_null())
        .count()
        .await?;

    db::table("category_stats")
        .filter(col("user_id").eq(user.id))
        .delete()
        .await?;

    if !counts.is_empty() {
        let rows = counts.into_iter().map(|count| {
            values! {
                user_id: user.id,
                category_id: count.category_id,
                total: count.total,
                completed: count.completed,
                created_at: laravel::now(),
                updated_at: laravel::now(),
            }
        });

        db::table("category_stats").insert(rows.collect::<Vec<_>>()).await?;
    }

    db::table("report_stats")
        .filter(col("user_id").eq(user.id))
        .delete()
        .await?;

    db::table("report_stats")
        .insert(values! {
            user_id: user.id,
            uncategorized: uncategorized,
            refreshed_at: laravel::now(),
        })
        .await?;

    Ok(())
}
