use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("category_todo", |table| {
            table.foreign_id("category_id").constrained().cascade_on_delete();
            table.foreign_id("todo_id").constrained().cascade_on_delete();

            table.unique(["category_id", "todo_id"]);
            table.index(["todo_id"]);
        })
        .await
}
