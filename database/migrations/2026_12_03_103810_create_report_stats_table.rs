use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("report_stats", |table| {
            table.foreign_id("user_id").constrained().cascade_on_delete();
            table.big_integer("uncategorized").unsigned();
            table.timestamp("refreshed_at");

            table.unique(["user_id"]);
        })
        .await
}
