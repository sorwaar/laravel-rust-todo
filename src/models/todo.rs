use laravel::auth::policy;
use laravel::model::{BelongsTo, BelongsToMany, Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::{Category, User};

#[model]
pub struct Todo {
    pub id: i64,
    pub user_id: i64,
    pub title: String,
    pub description: Option<String>,
    #[default]
    pub completed: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub user: BelongsTo<User>,
    #[belongs_to_many]
    pub categories: BelongsToMany<Category>,
}

pub struct TodoPolicy;

#[policy]
impl TodoPolicy {
    pub fn update(user: &User, todo: &Todo) -> bool {
        user.id == todo.user_id
    }

    pub fn delete(user: &User, todo: &Todo) -> bool {
        user.id == todo.user_id
    }
}

#[factory(Todo)]
pub struct TodoFactory;

impl TodoFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Todo> {
        create!(Todo {
            user: User::factory(),
            title: fake.sentence(),
            description: fake.paragraph(),
        })
    }
}
