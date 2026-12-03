use std::time::Instant;

use laravel::auth::Authenticated;
use laravel::db::{self, col};
use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use laravel::time::Timestamp;
use serde::Serialize;

use crate::actions::refresh_category_stats;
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

    let categories: Vec<CategoryReport> = db::table("category_stats as s")
        .join("categories as c", col("c.id").eq(col("s.category_id")))
        .filter(col("s.user_id").eq(user.id))
        .order_by(col("s.total").desc())
        .select(("c.id", "c.name", "c.color", "s.total", "s.completed"))
        .get()
        .await?;

    let report_stats: Option<(i64, Timestamp)> = db::table("report_stats")
        .filter(col("user_id").eq(user.id))
        .select(("uncategorized", "refreshed_at"))
        .first()
        .await?;

    let (uncategorized, refreshed_at) = match report_stats {
        Some((uncategorized, refreshed_at)) => (uncategorized, Some(refreshed_at)),
        None => (0, None),
    };

    let queries = query_log::drain();
    let handler_ms = started_at.elapsed().as_secs_f64() * 1000.0;

    Ok(inertia::render(
        "Reports/Index",
        props! { categories, uncategorized, refreshed_at, queries, handler_ms },
    ))
}

pub async fn refresh(Authenticated(user): Authenticated<User>) -> laravel::Result<Redirect> {
    refresh_category_stats(&user).await?;

    inertia::flash("toast", "Report refreshed.")?;

    Ok(Redirect::to("/reports"))
}
