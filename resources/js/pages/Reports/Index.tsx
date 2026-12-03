import { AppLayout } from '../../layouts/AppLayout';

type CategoryReport = {
    id: number;
    name: string;
    color: string;
    total: number;
    completed: number;
};

export default function Index({ categories, uncategorized }: { categories: CategoryReport[]; uncategorized: number }) {
    const assignments = categories.reduce((sum, category) => sum + category.total, 0);
    const busiest = categories[0]?.total ?? 0;

    return (
        <AppLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-semibold text-slate-900">Reports</h1>
                <p className="mt-1 text-sm text-slate-500">
                    {assignments.toLocaleString()} category assignments across {categories.length} categories, plus{' '}
                    {uncategorized.toLocaleString()} uncategorized todos.
                </p>
            </div>

            <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-900/5">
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
        </AppLayout>
    );
}
