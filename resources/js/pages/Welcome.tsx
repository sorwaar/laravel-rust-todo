import { Link, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

import laravel from '../../images/laravel.svg';
import sky from '../../images/sky.webp';
import { Button } from '../components/ui';

interface Props {
    laravelVersion: string;
}

type PageProps = {
    user: { name: string } | null;
};

const docs = 'https://laravel.com/rust/docs';

export default function Welcome({ laravelVersion }: Props) {
    const { user } = usePage<PageProps>().props;

    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white text-slate-500">
            <Terrain />

            <nav className="absolute inset-x-0 top-6 flex items-center justify-between px-6">
                <span className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
                        T
                    </span>
                    <span className="text-sm font-semibold text-slate-900">Todo App</span>
                </span>

                {!user && (
                    <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900">
                        Log in
                    </Link>
                )}
            </nav>

            <div className="relative z-10 flex flex-col items-center px-6 text-center">
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                    A todo list that stays out of your way
                </h1>
                <p className="mt-3 max-w-md text-balance text-slate-500">
                    Register, sign in, and keep a simple, private list of what needs doing.
                </p>

                <div className="mt-8">
                    {user ? (
                        <Link href="/todos">
                            <Button variant="primary" className="px-6 py-2.5 text-base">
                                Go to your todos
                            </Button>
                        </Link>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link href="/register">
                                <Button variant="primary" className="px-6 py-2.5 text-base">
                                    Get started
                                </Button>
                            </Link>
                            <Link href="/login">
                                <Button variant="secondary" className="px-6 py-2.5 text-base">
                                    Log in
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            <footer className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-4">
                <img
                    src={laravel}
                    alt="Laravel"
                    title={`Laravel for Rust v${laravelVersion}`}
                    className="h-6 w-auto opacity-65"
                />
                <a
                    href={docs}
                    target="_blank"
                    className="font-medium text-zinc-450 underline decoration-zinc-500/30 underline-offset-4 transition hover:decoration-zinc-500 text-[11px]"
                >
                    Documentation
                </a>
            </footer>
        </div>
    );
}

/** Draws the WebGPU terrain, keeping the sky image for browsers without WebGPU. */
function Terrain() {
    const canvas = useRef<HTMLCanvasElement>(null);
    const [rendering, setRendering] = useState(false);

    useEffect(() => {
        let stop: (() => void) | undefined;
        let cancelled = false;

        import('../welcome/terrain')
            .then(({ renderTerrain }) => renderTerrain(canvas.current!))
            .then((dispose) => {
                if (cancelled) return dispose();
                stop = dispose;
                setRendering(true);
            })
            .catch(() => undefined);

        return () => {
            cancelled = true;
            stop?.();
        };
    }, []);

    return (
        <>
            {!rendering && (
                <div
                    className="absolute inset-0 bg-cover bg-top bg-no-repeat opacity-20"
                    style={{ backgroundImage: `url(${sky})` }}
                />
            )}
            <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
        </>
    );
}
