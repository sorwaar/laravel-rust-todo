import { Form, Link } from '@inertiajs/react';

export default function Login() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-white px-6 text-[#1b1b18]">
            <div className="w-full max-w-sm">
                <h1 className="mb-6 text-xl font-semibold">Log in</h1>

                <Form action="/login" method="post" className="space-y-4">
                    {({ errors, processing }) => (
                        <>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    className="mt-1 w-full rounded-md border border-[#1b1b18]/15 px-3 py-2 text-sm"
                                />
                                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    className="mt-1 w-full rounded-md border border-[#1b1b18]/15 px-3 py-2 text-sm"
                                />
                                {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                            </div>

                            <label className="flex items-center gap-2 text-sm text-[#706f6c]">
                                <input type="checkbox" name="remember" value="true" />
                                Remember me
                            </label>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full rounded-md bg-[#1b1b18] px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
                            >
                                {processing ? 'Logging in...' : 'Log in'}
                            </button>
                        </>
                    )}
                </Form>

                <p className="mt-6 text-sm text-[#706f6c]">
                    Need an account?{' '}
                    <Link href="/register" className="font-medium text-[#1b1b18] underline">
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
}
