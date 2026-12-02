use laravel::auth::Authenticated;
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use serde::{Deserialize, Serialize};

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

#[derive(Serialize, Deserialize, Enum, Clone, Copy)]
#[serde(rename_all = "snake_case")]
pub enum Status {
    Active,
    Completed,
}

#[laravel::query]
pub struct TodoFilters {
    status: Option<Status>,
}

#[laravel::auth::page(home)]
pub async fn index(
    Authenticated(user): Authenticated<User>,
    Query(filters): Query<TodoFilters>,
) -> laravel::Result<Page> {
    let total = user.todos().count().await?;
    let completed = user.todos().filter(Todo::completed.eq(true)).count().await?;

    let todos = user
        .todos()
        .when_some(filters.status, |query, status| {
            query.filter(Todo::completed.eq(matches!(status, Status::Completed)))
        })
        .order_by(Todo::created_at.desc())
        .paginate(10)
        .await?
        .with_query_string();

    Ok(inertia::render(
        "Todos/Index",
        props! { todos, total, completed, status => filters.status },
    ))
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<NewTodo>,
) -> laravel::Result<Redirect> {
    create!(Todo { user: &user, ..input }).await?;

    inertia::flash("toast", "Todo added.")?;

    Ok(redirect!(index))
}

pub async fn update(
    user: Authenticated<User>,
    mut todo: Todo,
    Valid(input): Valid<EditTodo>,
) -> laravel::Result<Redirect> {
    user.authorize(TodoPolicy::update, &todo).await?;

    update!(todo { ..input }).await?;

    Ok(Redirect::back())
}

pub async fn destroy(user: Authenticated<User>, todo: Todo) -> laravel::Result<Redirect> {
    user.authorize(TodoPolicy::delete, &todo).await?;

    todo.delete().await?;

    inertia::flash("toast", "Todo deleted.")?;

    Ok(Redirect::back())
}
