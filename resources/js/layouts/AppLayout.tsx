import { Link, usePage } from '@inertiajs/react';
import { type ReactNode, useState } from 'react';

import { Toast } from '../components/Toast';
import { CheckCircleIcon, ClockIcon, ListIcon, LogoutIcon, MenuIcon } from '../components/icons';

type PageProps = {
    user: { name: string; email: string } | null;
};

const navItems = [
    { label: 'All todos', status: null, icon: ListIcon },
    { label: 'Active', status: 'active', icon: ClockIcon },
    { label: 'Completed', status: 'completed', icon: CheckCircleIcon },
] as const;

function initials(name: string) {
    return name
        .split(' ')
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();
}

export function AppLayout({ children }: { children: ReactNode }) {
    const page = usePage<PageProps>();
    const { user } = page.props;
    const currentStatus = new URLSearchParams(page.url.split('?')[1] ?? '').get('status');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50">
            <Toast />

            {sidebarOpen && (
                <div className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-white/10 bg-slate-900 px-3 py-4 transition-transform lg:translate-x-0 ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <Link href="/todos" className="flex items-center gap-2 px-2 py-2">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
                        T
                    </span>
                    <span className="text-lg font-semibold text-white">Todo App</span>
                </Link>

                <nav className="mt-6 flex flex-col gap-1">
                    {navItems.map((item) => {
                        const active = currentStatus === item.status;
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.label}
                                href={item.status ? `/todos?status=${item.status}` : '/todos'}
                                className={
                                    active
                                        ? 'flex items-center gap-3 rounded-lg bg-indigo-500/15 px-3 py-2 text-sm font-semibold text-white ring-1 ring-inset ring-indigo-500/20'
                                        : 'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-slate-200'
                                }
                            >
                                <Icon className={active ? 'size-4.5 shrink-0 text-indigo-400' : 'size-4.5 shrink-0'} />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="mt-auto border-t border-white/10 pt-3">
                    {user && (
                        <div className="flex items-center gap-2.5 rounded-lg px-2 py-2">
                            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-xs font-semibold text-indigo-300">
                                {initials(user.name)}
                            </span>
                            <div className="min-w-0 flex-1 leading-tight">
                                <p className="truncate text-sm font-medium text-white">{user.name}</p>
                                <p className="truncate text-xs text-slate-400">{user.email}</p>
                            </div>
                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                className="flex size-7 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-white/10 hover:text-white"
                                title="Log out"
                            >
                                <LogoutIcon className="size-4" />
                            </Link>
                        </div>
                    )}
                </div>
            </aside>

            <div className="lg:pl-64">
                <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(true)}
                        className="flex size-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                    >
                        <MenuIcon className="size-5" />
                    </button>
                    <span className="text-sm font-semibold text-slate-900">Todo App</span>
                </header>

                <main className="mx-auto max-w-3xl px-6 py-10">{children}</main>
            </div>
        </div>
    );
}
