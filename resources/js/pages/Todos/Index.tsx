import { Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';

import { Button, FieldError, TextArea, TextInput } from '../../components/ui';
import { CheckIcon, PencilIcon, PlusIcon, TrashIcon } from '../../components/icons';
import { AppLayout } from '../../layouts/AppLayout';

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

type Status = 'active' | 'completed';

export default function Index({
    todos,
    total,
    completed,
    status,
}: {
    todos: Paginator<Todo>;
    total: number;
    completed: number;
    status: Status | null;
}) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const active = total - completed;

    return (
        <AppLayout>
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-slate-900">Your todos</h1>
                    <p className="mt-1 text-sm text-slate-500">
                        {total === 0
                            ? 'Nothing on your list yet.'
                            : `${active} active, ${completed} of ${total} done.`}
                    </p>
                </div>

                {total > 0 && (
                    <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-200">
                        <div
                            className="h-full rounded-full bg-indigo-600 transition-all"
                            style={{ width: `${total === 0 ? 0 : (completed / total) * 100}%` }}
                        />
                    </div>
                )}
            </div>

            <NewTodoForm />

            <FilterTabs status={status} />

            <ul className="mt-4 divide-y divide-slate-100 rounded-xl bg-white shadow-sm ring-1 ring-slate-900/5">
                {todos.data.length === 0 && (
                    <li className="px-5 py-10 text-center text-sm text-slate-500">
                        {status ? `No ${status} todos.` : 'No todos yet — add one above.'}
                    </li>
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
        </AppLayout>
    );
}

function FilterTabs({ status }: { status: Status | null }) {
    const tabs: { label: string; href: string; active: boolean }[] = [
        { label: 'All', href: '/todos', active: status === null },
        { label: 'Active', href: '/todos?status=active', active: status === 'active' },
        { label: 'Completed', href: '/todos?status=completed', active: status === 'completed' },
    ];

    return (
        <div className="mt-6 flex gap-1 border-b border-slate-200">
            {tabs.map((tab) => (
                <Link
                    key={tab.label}
                    href={tab.href}
                    preserveScroll
                    className={
                        tab.active
                            ? 'border-b-2 border-indigo-600 px-3 pb-2 text-sm font-medium text-indigo-600'
                            : 'border-b-2 border-transparent px-3 pb-2 text-sm font-medium text-slate-500 hover:text-slate-700'
                    }
                >
                    {tab.label}
                </Link>
            ))}
        </div>
    );
}

function NewTodoForm() {
    const { data, setData, post, processing, errors, reset } = useForm({
        title: '',
        description: '',
    });
    const [expanded, setExpanded] = useState(false);

    function submit(event: React.FormEvent) {
        event.preventDefault();
        post('/todos', {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setExpanded(false);
            },
        });
    }

    return (
        <form
            onSubmit={submit}
            className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-900/5 focus-within:ring-indigo-600"
        >
            <div className="flex gap-2">
                <PlusIcon className="mt-2 size-5 shrink-0 text-slate-400" />
                <TextInput
                    placeholder="What needs doing?"
                    value={data.title}
                    onChange={(event) => setData('title', event.target.value)}
                    onFocus={() => setExpanded(true)}
                    invalid={!!errors.title}
                    className="shadow-none ring-0 focus:ring-0"
                />
                <Button type="submit" disabled={processing}>
                    Add
                </Button>
            </div>
            <FieldError>{errors.title}</FieldError>

            {expanded && (
                <TextArea
                    placeholder="Add a description (optional)"
                    value={data.description}
                    onChange={(event) => setData('description', event.target.value)}
                    rows={2}
                    className="mt-3 ml-7 shadow-none ring-0 focus:ring-0"
                />
            )}
        </form>
    );
}

function TodoRow({ todo, onEdit }: { todo: Todo; onEdit: () => void }) {
    function toggleCompleted() {
        router.put(
            `/todos/${todo.id}`,
            { title: todo.title, description: todo.description ?? '', completed: !todo.completed },
            { preserveScroll: true },
        );
    }

    function destroy() {
        router.delete(`/todos/${todo.id}`, { preserveScroll: true });
    }

    return (
        <li className="group flex items-start gap-3 px-5 py-4">
            <button
                type="button"
                onClick={toggleCompleted}
                className={
                    todo.completed
                        ? 'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white'
                        : 'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ring-1 ring-inset ring-slate-300 hover:ring-indigo-600'
                }
                aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
            >
                {todo.completed && <CheckIcon className="size-3.5" />}
            </button>

            <div className="min-w-0 flex-1">
                <p className={todo.completed ? 'truncate text-sm text-slate-400 line-through' : 'truncate text-sm text-slate-900'}>
                    {todo.title}
                </p>
                {todo.description && <p className="mt-0.5 text-sm text-slate-500">{todo.description}</p>}
            </div>

            <div className="flex shrink-0 gap-1 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                <button
                    type="button"
                    onClick={onEdit}
                    className="flex size-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    aria-label="Edit"
                >
                    <PencilIcon className="size-4" />
                </button>
                <button
                    type="button"
                    onClick={destroy}
                    className="flex size-8 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    aria-label="Delete"
                >
                    <TrashIcon className="size-4" />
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
        put(`/todos/${todo.id}`, { preserveScroll: true, onSuccess: onDone });
    }

    return (
        <li className="bg-slate-50/60 px-5 py-4">
            <form onSubmit={submit} className="space-y-3">
                <TextInput
                    value={data.title}
                    onChange={(event) => setData('title', event.target.value)}
                    invalid={!!errors.title}
                    autoFocus
                />
                <FieldError>{errors.title}</FieldError>

                <TextArea
                    value={data.description}
                    onChange={(event) => setData('description', event.target.value)}
                    rows={2}
                />

                <label className="flex items-center gap-2 text-sm text-slate-600">
                    <input
                        type="checkbox"
                        checked={data.completed}
                        onChange={(event) => setData('completed', event.target.checked)}
                        className="size-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
                    />
                    Completed
                </label>

                <div className="flex gap-2">
                    <Button type="submit" disabled={processing}>
                        Save
                    </Button>
                    <Button type="button" variant="secondary" onClick={onDone}>
                        Cancel
                    </Button>
                </div>
            </form>
        </li>
    );
}

function Pagination({ links }: { links: PaginationLink[] }) {
    if (links.length <= 3) return null;

    return (
        <nav className="mt-6 flex flex-wrap items-center justify-center gap-1">
            {links.map((link, index) =>
                link.url ? (
                    <Link
                        key={index}
                        href={link.url}
                        preserveScroll
                        className={
                            link.active
                                ? 'rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white'
                                : 'rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100'
                        }
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ) : (
                    <span
                        key={index}
                        className="px-3 py-1.5 text-sm text-slate-400"
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ),
            )}
        </nav>
    );
}
