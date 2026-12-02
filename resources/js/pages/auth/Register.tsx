import { Form, Link } from '@inertiajs/react';

export default function Register() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-white px-6 text-[#1b1b18]">
            <div className="w-full max-w-sm">
                <h1 className="mb-6 text-xl font-semibold">Create an account</h1>

                <Form action="/register" method="post" className="space-y-4">
                    {({ errors, processing }) => (
                        <>
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium">
                                    Name
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    className="mt-1 w-full rounded-md border border-[#1b1b18]/15 px-3 py-2 text-sm"
                                />
                                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                            </div>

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
                                    autoComplete="new-password"
                                    className="mt-1 w-full rounded-md border border-[#1b1b18]/15 px-3 py-2 text-sm"
                                />
                                {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                            </div>

                            <div>
                                <label htmlFor="password_confirmation" className="block text-sm font-medium">
                                    Confirm password
                                </label>
                                <input
                                    id="password_confirmation"
                                    name="password_confirmation"
                                    type="password"
                                    autoComplete="new-password"
                                    className="mt-1 w-full rounded-md border border-[#1b1b18]/15 px-3 py-2 text-sm"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full rounded-md bg-[#1b1b18] px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
                            >
                                {processing ? 'Creating account...' : 'Register'}
                            </button>
                        </>
                    )}
                </Form>

                <p className="mt-6 text-sm text-[#706f6c]">
                    Already have an account?{' '}
                    <Link href="/login" className="font-medium text-[#1b1b18] underline">
                        Log in
                    </Link>
                </p>
            </div>
        </div>
    );
}
