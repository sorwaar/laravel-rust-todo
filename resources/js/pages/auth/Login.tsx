import { Form, Link } from '@inertiajs/react';

import { Button, FieldError, Label, TextInput } from '../../components/ui';
import { GuestLayout } from '../../layouts/GuestLayout';

export default function Login() {
    return (
        <GuestLayout
            title="Log in to your account"
            footer={
                <>
                    Need an account?{' '}
                    <Link href="/register" className="font-medium text-indigo-600 hover:text-indigo-500">
                        Register
                    </Link>
                </>
            }
        >
            <Form action="/login" method="post" className="space-y-5">
                {({ errors, processing }) => (
                    <>
                        <div>
                            <Label htmlFor="email">Email</Label>
                            <TextInput
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                autoFocus
                                invalid={!!errors.email}
                            />
                            <FieldError>{errors.email}</FieldError>
                        </div>

                        <div>
                            <Label htmlFor="password">Password</Label>
                            <TextInput
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                invalid={!!errors.password}
                            />
                            <FieldError>{errors.password}</FieldError>
                        </div>

                        <label className="flex items-center gap-2 text-sm text-slate-600">
                            <input
                                type="checkbox"
                                name="remember"
                                value="true"
                                className="size-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
                            />
                            Remember me
                        </label>

                        <Button type="submit" disabled={processing} className="w-full">
                            {processing ? 'Logging in…' : 'Log in'}
                        </Button>
                    </>
                )}
            </Form>
        </GuestLayout>
    );
}
