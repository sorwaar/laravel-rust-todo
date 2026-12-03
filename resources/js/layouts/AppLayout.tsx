import { Link, usePage } from '@inertiajs/react';
import { type ReactNode, useEffect, useRef, useState } from 'react';

import { Toast } from '../components/Toast';
import {
    ChartBarIcon,
    CheckCircleIcon,
    ChevronsLeftIcon,
    ChevronsRightIcon,
    ClockIcon,
    ListIcon,
    LogoutIcon,
    MenuIcon,
} from '../components/icons';

type PageProps = {
    user: { name: string; email: string } | null;
};

const todoNavItems = [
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
    const [path, query] = page.url.split('?');
    const currentStatus = new URLSearchParams(query ?? '').get('status');
    const onTodos = path === '/todos';
    const [mobileOpen, setMobileOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50">
            <Toast />

            {mobileOpen && (
                <div className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden" onClick={() => setMobileOpen(false)} />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-white/10 bg-slate-900 px-3 py-4 transition-all lg:translate-x-0 ${
                    mobileOpen ? 'translate-x-0' : '-translate-x-full'
                } ${collapsed ? 'lg:w-20' : 'lg:w-64'}`}
            >
                <Link href="/todos" className="flex items-center gap-2 px-2 py-2">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
                        T
                    </span>
                    {!collapsed && <span className="text-lg font-semibold text-white">Todo App</span>}
                </Link>

                <nav className="mt-6 flex flex-col gap-1">
                    {todoNavItems.map((item) => {
                        const active = onTodos && currentStatus === item.status;

                        return (
                            <NavLink
                                key={item.label}
                                label={item.label}
                                href={item.status ? `/todos?status=${item.status}` : '/todos'}
                                icon={item.icon}
                                active={active}
                                collapsed={collapsed}
                            />
                        );
                    })}

                    <div className="my-2 border-t border-white/10" />

                    <NavLink
                        label="Reports"
                        href="/reports"
                        icon={ChartBarIcon}
                        active={path === '/reports'}
                        collapsed={collapsed}
                    />
                </nav>

                <button
                    type="button"
                    onClick={() => setCollapsed((value) => !value)}
                    className={`mt-auto hidden items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-slate-200 lg:flex ${collapsed ? 'lg:justify-center' : ''}`}
                >
                    {collapsed ? (
                        <ChevronsRightIcon className="size-4.5 shrink-0" />
                    ) : (
                        <ChevronsLeftIcon className="size-4.5 shrink-0" />
                    )}
                    {!collapsed && 'Collapse'}
                </button>
            </aside>

            <div className={`transition-all ${collapsed ? 'lg:pl-20' : 'lg:pl-64'}`}>
                <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:px-6">
                    <button
                        type="button"
                        onClick={() => setMobileOpen(true)}
                        className="flex size-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"
                    >
                        <MenuIcon className="size-5" />
                    </button>

                    <span className="text-sm font-semibold text-slate-900 lg:hidden">Todo App</span>

                    <div className="hidden lg:block" />

                    {user && <UserMenu user={user} />}
                </header>

                <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
            </div>
        </div>
    );
}

function NavLink({
    label,
    href,
    icon: Icon,
    active,
    collapsed,
}: {
    label: string;
    href: string;
    icon: (props: { className?: string }) => ReactNode;
    active: boolean;
    collapsed: boolean;
}) {
    return (
        <Link
            href={href}
            title={collapsed ? label : undefined}
            className={
                active
                    ? `flex items-center gap-3 rounded-lg bg-indigo-500/15 px-3 py-2 text-sm font-semibold text-white ring-1 ring-inset ring-indigo-500/20 ${collapsed ? 'lg:justify-center' : ''}`
                    : `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-slate-200 ${collapsed ? 'lg:justify-center' : ''}`
            }
        >
            <Icon className={active ? 'size-4.5 shrink-0 text-indigo-400' : 'size-4.5 shrink-0'} />
            {!collapsed && label}
        </Link>
    );
}

function UserMenu({ user }: { user: { name: string; email: string } }) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;

        function handleClick(event: MouseEvent) {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                setOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, [open]);

    return (
        <div className="relative" ref={ref}>
            <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                className="flex size-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700 hover:bg-indigo-200"
            >
                {initials(user.name)}
            </button>

            {open && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white py-1.5 shadow-lg ring-1 ring-slate-900/10">
                    <div className="px-3.5 py-2">
                        <p className="truncate text-sm font-medium text-slate-900">{user.name}</p>
                        <p className="truncate text-xs text-slate-500">{user.email}</p>
                    </div>
                    <div className="my-1 border-t border-slate-100" />
                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="flex w-full items-center gap-2.5 px-3.5 py-2 text-sm text-slate-700 hover:bg-slate-50"
                    >
                        <LogoutIcon className="size-4 text-slate-400" />
                        Log out
                    </Link>
                </div>
            )}
        </div>
    );
}
