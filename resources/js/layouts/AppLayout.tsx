import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { Toast } from '../components/Toast';
import { LogoutIcon } from '../components/icons';

type PageProps = {
    user: { name: string; email: string } | null;
};

export function AppLayout({ children }: { children: ReactNode }) {
    const { user } = usePage<PageProps>().props;

    return (
        <div className="min-h-screen bg-slate-50">
            <Toast />

            <header className="border-b border-slate-200 bg-white">
                <div className="mx-auto flex max-w-2xl items-center justify-between px-6 py-4">
                    <Link href="/todos" className="flex items-center gap-2">
                        <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
                            T
                        </span>
                        <span className="text-lg font-semibold text-slate-900">Todo App</span>
                    </Link>

                    {user && (
                        <div className="flex items-center gap-4">
                            <div className="text-right leading-tight">
                                <p className="text-sm font-medium text-slate-900">{user.name}</p>
                                <p className="text-xs text-slate-500">{user.email}</p>
                            </div>
                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                className="flex size-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                                title="Log out"
                            >
                                <LogoutIcon className="size-5" />
                            </Link>
                        </div>
                    )}
                </div>
            </header>

            <main className="mx-auto max-w-2xl px-6 py-10">{children}</main>
        </div>
    );
}
