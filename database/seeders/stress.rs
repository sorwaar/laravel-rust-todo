use laravel::db::seeder;

use crate::models::{Todo, User};

#[seeder]
pub async fn stress() -> laravel::Result<()> {
    let user = User::first_where(User::email.eq("test@example.com"))
        .await?
        .expect("run `laravel db:seed` first to create the test user");

    let count: usize = std::env::var("STRESS_COUNT")
        .ok()
        .and_then(|value| value.parse().ok())
        .unwrap_or(10_000);

    Todo::factory().count(count).for_(Todo::user, &user).insert().await?;

    Ok(())
}
