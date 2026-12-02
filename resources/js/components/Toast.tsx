import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export function Toast() {
    const { flash } = usePage<{ flash: { toast?: unknown } }>().props as unknown as {
        flash: { toast?: unknown };
    };
    const message = typeof flash?.toast === 'string' ? flash.toast : null;
    const [visible, setVisible] = useState(false);
    const [shown, setShown] = useState<string | null>(null);

    useEffect(() => {
        if (message && message !== shown) {
            setShown(message);
            setVisible(true);
            const timeout = setTimeout(() => setVisible(false), 2500);
            return () => clearTimeout(timeout);
        }
    }, [message, shown]);

    if (!shown) return null;

    return (
        <div
            className={`pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center transition-all duration-300 ${
                visible ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
            }`}
        >
            <div className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-lg">
                {shown}
            </div>
        </div>
    );
}
