use std::time::Instant;

use laravel::auth::Authenticated;
use laravel::db::{self, col};
use laravel::inertia::{self, Page, props};
use serde::Serialize;

use crate::models::User;
use crate::support::query_log;

#[derive(db::FromRow, Serialize)]
pub struct CategoryReport {
    id: i64,
    name: String,
    color: String,
    total: i64,
    completed: i64,
}

pub async fn index(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    let started_at = Instant::now();

    let categories: Vec<CategoryReport> = db::table("categories as c")
        .join("category_todo as ct", col("ct.category_id").eq(col("c.id")))
        .join("todos as t", col("t.id").eq(col("ct.todo_id")))
        .filter(col("t.user_id").eq(user.id))
        .group_by(["c.id", "c.name", "c.color"])
        .select((
            "c.id",
            "c.name",
            "c.color",
            col("*").count().alias("total"),
            db::raw!("sum(case when t.completed then 1 else 0 end)").alias("completed"),
        ))
        .order_by(db::raw!("count(*)").desc())
        .get()
        .await?;

    let uncategorized = db::table("todos")
        .left_join("category_todo", col("category_todo.todo_id").eq(col("todos.id")))
        .filter(col("todos.user_id").eq(user.id) & col("category_todo.todo_id").is_null())
        .count()
        .await?;

    let queries = query_log::drain();
    let handler_ms = started_at.elapsed().as_secs_f64() * 1000.0;

    Ok(inertia::render(
        "Reports/Index",
        props! { categories, uncategorized, queries, handler_ms },
    ))
}
