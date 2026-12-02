import { Link, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

type Todo = {
    id: number;
    title: string;
    description: string | null;
    completed: boolean;
};

type PaginationLink = {
    url: string | null;
    label: string;
    page: number | null;
    active: boolean;
};

type Paginator<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    total: number;
    links: PaginationLink[];
};

type PageProps = {
    user: { name: string } | null;
};

export default function Index({ todos }: { todos: Paginator<Todo> }) {
    const { user } = usePage<PageProps>().props;
    const [editingId, setEditingId] = useState<number | null>(null);

    return (
        <div className="min-h-screen bg-[#fafafa] px-6 py-10 text-[#1b1b18]">
            <div className="mx-auto max-w-2xl">
                <header className="mb-8 flex items-center justify-between">
                    <h1 className="text-xl font-semibold">Todos</h1>
                    <div className="flex items-center gap-4 text-sm text-[#706f6c]">
                        <span>{user?.name}</span>
                        <Link href="/logout" method="post" as="button" className="font-medium text-[#1b1b18] underline">
                            Log out
                        </Link>
                    </div>
                </header>

                <NewTodoForm />

                <p className="mt-6 text-sm text-[#706f6c]">{todos.total} total</p>

                <ul className="mt-2 divide-y divide-[#1b1b18]/10 rounded-lg border border-[#1b1b18]/10 bg-white">
                    {todos.data.length === 0 && (
                        <li className="p-6 text-sm text-[#706f6c]">No todos yet — add one above.</li>
                    )}

                    {todos.data.map((todo) =>
                        editingId === todo.id ? (
                            <EditTodoForm key={todo.id} todo={todo} onDone={() => setEditingId(null)} />
                        ) : (
                            <TodoRow key={todo.id} todo={todo} onEdit={() => setEditingId(todo.id)} />
                        ),
                    )}
                </ul>

                <Pagination links={todos.links} />
            </div>
        </div>
    );
}

function Pagination({ links }: { links: PaginationLink[] }) {
    if (links.length <= 3) return null;

    return (
        <nav className="mt-4 flex flex-wrap gap-2 text-sm">
            {links.map((link, index) =>
                link.url ? (
                    <Link
                        key={index}
                        href={link.url}
                        preserveScroll
                        className={
                            link.active
                                ? 'rounded-md bg-[#1b1b18] px-3 py-1 font-medium text-white'
                                : 'rounded-md border border-[#1b1b18]/15 px-3 py-1 text-[#1b1b18]'
                        }
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ) : (
                    <span key={index} className="px-3 py-1 text-[#706f6c]" dangerouslySetInnerHTML={{ __html: link.label }} />
                ),
            )}
        </nav>
    );
}

function NewTodoForm() {
    const { data, setData, post, processing, errors, reset } = useForm({
        title: '',
        description: '',
    });

    function submit(event: React.FormEvent) {
        event.preventDefault();
        post('/todos', { onSuccess: () => reset() });
    }

    return (
        <form onSubmit={submit} className="rounded-lg border border-[#1b1b18]/10 bg-white p-4">
            <div className="flex gap-2">
                <input
                    type="text"
                    placeholder="Add a todo..."
                    value={data.title}
                    onChange={(event) => setData('title', event.target.value)}
                    className="flex-1 rounded-md border border-[#1b1b18]/15 px-3 py-2 text-sm"
                />
                <button
                    type="submit"
                    disabled={processing}
                    className="rounded-md bg-[#1b1b18] px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
                >
                    Add
                </button>
            </div>
            {errors.title && <p className="mt-2 text-sm text-red-600">{errors.title}</p>}

            <textarea
                placeholder="Description (optional)"
                value={data.description}
                onChange={(event) => setData('description', event.target.value)}
                rows={2}
                className="mt-2 w-full rounded-md border border-[#1b1b18]/15 px-3 py-2 text-sm"
            />
        </form>
    );
}

function TodoRow({ todo, onEdit }: { todo: Todo; onEdit: () => void }) {
    function toggleCompleted() {
        router.put(`/todos/${todo.id}`, {
            title: todo.title,
            description: todo.description ?? '',
            completed: !todo.completed,
        });
    }

    function destroy() {
        router.delete(`/todos/${todo.id}`);
    }

    return (
        <li className="flex items-start justify-between gap-4 p-4">
            <div className="flex items-start gap-3">
                <input type="checkbox" checked={todo.completed} onChange={toggleCompleted} className="mt-1" />
                <div>
                    <p className={todo.completed ? 'text-sm text-[#706f6c] line-through' : 'text-sm'}>{todo.title}</p>
                    {todo.description && <p className="mt-1 text-sm text-[#706f6c]">{todo.description}</p>}
                </div>
            </div>

            <div className="flex shrink-0 gap-3 text-sm">
                <button onClick={onEdit} className="font-medium text-[#1b1b18] underline">
                    Edit
                </button>
                <button onClick={destroy} className="font-medium text-red-600 underline">
                    Delete
                </button>
            </div>
        </li>
    );
}

function EditTodoForm({ todo, onDone }: { todo: Todo; onDone: () => void }) {
    const { data, setData, put, processing, errors } = useForm({
        title: todo.title,
        description: todo.description ?? '',
        completed: todo.completed,
    });

    function submit(event: React.FormEvent) {
        event.preventDefault();
        put(`/todos/${todo.id}`, { onSuccess: onDone });
    }

    return (
        <li className="p-4">
            <form onSubmit={submit} className="space-y-2">
                <input
                    type="text"
                    value={data.title}
                    onChange={(event) => setData('title', event.target.value)}
                    className="w-full rounded-md border border-[#1b1b18]/15 px-3 py-2 text-sm"
                />
                {errors.title && <p className="text-sm text-red-600">{errors.title}</p>}

                <textarea
                    value={data.description}
                    onChange={(event) => setData('description', event.target.value)}
                    rows={2}
                    className="w-full rounded-md border border-[#1b1b18]/15 px-3 py-2 text-sm"
                />

                <label className="flex items-center gap-2 text-sm text-[#706f6c]">
                    <input
                        type="checkbox"
                        checked={data.completed}
                        onChange={(event) => setData('completed', event.target.checked)}
                    />
                    Completed
                </label>

                <div className="flex gap-3 text-sm">
                    <button type="submit" disabled={processing} className="font-medium text-[#1b1b18] underline">
                        Save
                    </button>
                    <button type="button" onClick={onDone} className="font-medium text-[#706f6c] underline">
                        Cancel
                    </button>
                </div>
            </form>
        </li>
    );
}
