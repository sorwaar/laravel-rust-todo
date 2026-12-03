use laravel::model::{BelongsToMany, model};
use laravel::time::Timestamp;

use crate::models::Todo;

#[model]
pub struct Category {
    pub id: i64,
    pub name: String,
    pub color: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to_many]
    pub todos: BelongsToMany<Todo>,
}
