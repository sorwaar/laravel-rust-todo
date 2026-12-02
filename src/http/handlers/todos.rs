use laravel::auth::Authenticated;
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{Todo, TodoPolicy, User};

#[laravel::input(fills = Todo)]
#[validate(authenticated)]
pub struct NewTodo {
    #[validate(required, max_length(255))]
    pub title: String,
    pub description: Option<String>,
}

#[laravel::input(fills = Todo)]
#[validate(authenticated)]
pub struct EditTodo {
    #[validate(required, max_length(255))]
    pub title: String,
    pub description: Option<String>,
    #[serde(default)]
    pub completed: bool,
}

#[laravel::auth::page(home)]
pub async fn index(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    let todos = user
        .todos()
        .order_by(Todo::created_at.desc())
        .paginate(25)
        .await?;

    Ok(inertia::render("Todos/Index", props! { todos }))
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<NewTodo>,
) -> laravel::Result<Redirect> {
    create!(Todo { user: &user, ..input }).await?;

    Ok(redirect!(index))
}

pub async fn update(
    user: Authenticated<User>,
    mut todo: Todo,
    Valid(input): Valid<EditTodo>,
) -> laravel::Result<Redirect> {
    user.authorize(TodoPolicy::update, &todo).await?;

    update!(todo { ..input }).await?;

    Ok(redirect!(index))
}

pub async fn destroy(user: Authenticated<User>, todo: Todo) -> laravel::Result<Redirect> {
    user.authorize(TodoPolicy::delete, &todo).await?;

    todo.delete().await?;

    Ok(redirect!(index))
}
