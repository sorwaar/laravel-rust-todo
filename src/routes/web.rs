use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::http::middleware::Timeout;
use laravel::prelude::*;

use crate::http::handlers::{auth, reports, todos, welcome};

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);

    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/register", auth::create_account);
        route.post("/register", auth::register);
        route.get("/login", auth::show_login);
        route.post("/login", auth::login);
    });

    route.post("/logout", auth::logout);

    route.middleware(Authenticate).group(|route| {
        route.get("/todos", todos::index);
        route.post("/todos", todos::store);
        route.put("/todos/{todo}", todos::update);
        route.delete("/todos/{todo}", todos::destroy);
        route.get("/reports", reports::index);
        route
            .post("/reports/refresh", reports::refresh)
            .middleware(Timeout::after(5.minutes()));
    });

    route.fallback(async || laravel::abort(404));
}
