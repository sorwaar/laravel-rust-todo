use laravel::db::{self, seeder, values};
use laravel::model::create;
use rand::RngExt;
use rand::seq::IndexedRandom;

use crate::models::{Category, Todo};

const NAMES: [(&str, &str); 24] = [
    ("Work", "#6366f1"),
    ("Personal", "#ec4899"),
    ("Shopping", "#f59e0b"),
    ("Health", "#10b981"),
    ("Finance", "#0ea5e9"),
    ("Travel", "#8b5cf6"),
    ("Learning", "#14b8a6"),
    ("Home", "#f97316"),
    ("Fitness", "#22c55e"),
    ("Urgent", "#ef4444"),
    ("Ideas", "#a855f7"),
    ("Projects", "#3b82f6"),
    ("Family", "#f43f5e"),
    ("Errands", "#eab308"),
    ("Hobbies", "#06b6d4"),
    ("Admin", "#64748b"),
    ("Writing", "#84cc16"),
    ("Cooking", "#fb923c"),
    ("Garden", "#4ade80"),
    ("Reading", "#c084fc"),
    ("Social", "#fb7185"),
    ("Maintenance", "#94a3b8"),
    ("Side Project", "#38bdf8"),
    ("Other", "#a8a29e"),
];

#[seeder]
pub async fn categories() -> laravel::Result<()> {
    for (name, color) in NAMES {
        Category::first_or_create(Category::name.eq(name), create!(Category { name, color, .. })).await?;
    }

    let category_ids = Category::query().pluck(Category::id).await?;
    let todo_ids = Todo::query().pluck(Todo::id).await?;

    let rows = {
        let mut rng = rand::rng();
        let mut rows = Vec::new();

        for todo_id in todo_ids {
            let count = rng.random_range(1..=3);

            for category_id in category_ids.sample(&mut rng, count) {
                rows.push(values! { category_id: *category_id, todo_id: todo_id });
            }
        }

        rows
    };

    for chunk in rows.chunks(1000) {
        db::table("category_todo").insert_or_ignore(chunk.to_vec()).await?;
    }

    Ok(())
}
