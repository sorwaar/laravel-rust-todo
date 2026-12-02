use laravel::db::seeder;

use crate::models::{Todo, User};

#[seeder]
pub async fn stress() -> laravel::Result<()> {
    let user = User::first_where(User::email.eq("test@example.com"))
        .await?
        .expect("run `laravel db:seed` first to create the test user");

    Todo::factory()
        .count(10_000)
        .for_(Todo::user, &user)
        .insert()
        .await?;

    Ok(())
}
