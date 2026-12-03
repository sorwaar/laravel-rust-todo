import { useForm } from '@inertiajs/react';

import { Button } from '../../components/ui';
import { AppLayout } from '../../layouts/AppLayout';

type CategoryReport = {
    id: number;
    name: string;
    color: string;
    total: number;
    completed: number;
};

type QueryLogEntry = {
    sql: string;
    connection: string;
    elapsed: string;
};

export default function Index({
    categories,
    uncategorized,
    refreshed_at: refreshedAt,
    queries,
    handler_ms: handlerMs,
}: {
    categories: CategoryReport[];
    uncategorized: number;
    refreshed_at: string | null;
    queries: QueryLogEntry[];
    handler_ms: number;
}) {
    const assignments = categories.reduce((sum, category) => sum + category.total, 0);
    const busiest = categories[0]?.total ?? 0;
    const { post, processing } = useForm({});

    return (
        <AppLayout>
            <div className="mb-8 flex items-start justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold text-slate-900">Reports</h1>
                    <p className="mt-1 text-sm text-slate-500">
                        {categories.length === 0 && uncategorized === 0 ? (
                            'No report data yet.'
                        ) : (
                            <>
                                {assignments.toLocaleString()} category assignments across {categories.length}{' '}
                                categories, plus {uncategorized.toLocaleString()} uncategorized todos.
                            </>
                        )}
                        {refreshedAt && (
                            <span className="text-slate-400">
                                {' '}
                                · refreshed {new Date(refreshedAt).toLocaleString()}
                            </span>
                        )}
                    </p>
                </div>

                <Button
                    type="button"
                    variant="secondary"
                    disabled={processing}
                    onClick={() => post('/reports/refresh')}
                >
                    {processing ? 'Refreshing…' : 'Refresh'}
                </Button>
            </div>

            <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                <div className="min-w-0 flex-1 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-900/5">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-slate-100 text-left text-xs font-medium tracking-wide text-slate-500 uppercase">
                                <th className="px-5 py-3">Category</th>
                                <th className="px-5 py-3">Distribution</th>
                                <th className="px-5 py-3 text-right">Completed</th>
                                <th className="px-5 py-3 text-right">Total</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {categories.map((category) => (
                                <tr key={category.id}>
                                    <td className="px-5 py-3">
                                        <span className="flex items-center gap-2 font-medium text-slate-900">
                                            <span
                                                className="size-2.5 shrink-0 rounded-full"
                                                style={{ backgroundColor: category.color }}
                                            />
                                            {category.name}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3">
                                        <div className="h-2 w-full max-w-40 overflow-hidden rounded-full bg-slate-100">
                                            <div
                                                className="h-full rounded-full"
                                                style={{
                                                    width: `${busiest === 0 ? 0 : (category.total / busiest) * 100}%`,
                                                    backgroundColor: category.color,
                                                }}
                                            />
                                        </div>
                                    </td>
                                    <td className="px-5 py-3 text-right text-slate-500">
                                        {category.completed.toLocaleString()}
                                    </td>
                                    <td className="px-5 py-3 text-right font-medium text-slate-900">
                                        {category.total.toLocaleString()}
                                    </td>
                                </tr>
                            ))}

                            {uncategorized > 0 && (
                                <tr>
                                    <td className="px-5 py-3">
                                        <span className="flex items-center gap-2 font-medium text-slate-500">
                                            <span className="size-2.5 shrink-0 rounded-full bg-slate-300" />
                                            Uncategorized
                                        </span>
                                    </td>
                                    <td className="px-5 py-3" />
                                    <td className="px-5 py-3 text-right text-slate-400">—</td>
                                    <td className="px-5 py-3 text-right font-medium text-slate-900">
                                        {uncategorized.toLocaleString()}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <QueryLogPanel queries={queries} handlerMs={handlerMs} />
            </div>
        </AppLayout>
    );
}

function QueryLogPanel({ queries, handlerMs }: { queries: QueryLogEntry[]; handlerMs: number }) {
    return (
        <aside className="w-full shrink-0 rounded-xl bg-white shadow-sm ring-1 ring-slate-900/5 lg:sticky lg:top-20 lg:w-96">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                <h2 className="text-sm font-semibold text-slate-900">Query log</h2>
                <span className="text-xs text-slate-500">
                    {queries.length} {queries.length === 1 ? 'query' : 'queries'} · {handlerMs.toFixed(1)}ms handler
                </span>
            </div>

            <ol className="max-h-[32rem] divide-y divide-slate-100 overflow-y-auto">
                {queries.map((query, index) => (
                    <li key={index} className="px-4 py-3">
                        <div className="flex items-start justify-between gap-3">
                            <code
                                className="min-w-0 flex-1 truncate font-mono text-xs text-slate-600"
                                title={query.sql}
                            >
                                {query.sql}
                            </code>
                            <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                                {query.elapsed}
                            </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-400">{query.connection}</p>
                    </li>
                ))}

                {queries.length === 0 && (
                    <li className="px-4 py-6 text-center text-sm text-slate-400">No queries recorded.</li>
                )}
            </ol>
        </aside>
    );
}
