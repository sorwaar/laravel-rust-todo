import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

export function GuestLayout({
    title,
    footer,
    children,
}: {
    title: string;
    footer: ReactNode;
    children: ReactNode;
}) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 py-12">
            <div className="w-full max-w-sm">
                <Link href="/" className="mb-8 flex items-center justify-center gap-2">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
                        T
                    </span>
                    <span className="text-lg font-semibold text-slate-900">Todo App</span>
                </Link>

                <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-900/5">
                    <h1 className="mb-6 text-center text-xl font-semibold text-slate-900">{title}</h1>
                    {children}
                </div>

                <p className="mt-6 text-center text-sm text-slate-500">{footer}</p>
            </div>
        </div>
    );
}
