use laravel::context;
use laravel::db;
use serde::{Deserialize, Serialize};

const CONTEXT_KEY: &str = "query_log";

#[derive(Clone, Serialize, Deserialize)]
pub struct QueryLogEntry {
    pub sql: String,
    pub connection: String,
    pub elapsed: String,
}

pub fn install() {
    db::listen(|query| {
        let mut entries = context::get_hidden::<Vec<QueryLogEntry>>(CONTEXT_KEY).unwrap_or_default();

        entries.push(QueryLogEntry {
            sql: query.sql.to_string(),
            connection: query.connection.to_string(),
            elapsed: query.elapsed.to_string(),
        });

        context::add_hidden(CONTEXT_KEY, entries);
    });
}

pub fn drain() -> Vec<QueryLogEntry> {
    context::get_hidden::<Vec<QueryLogEntry>>(CONTEXT_KEY).unwrap_or_default()
}
