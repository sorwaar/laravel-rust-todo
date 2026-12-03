import { Form, Link } from '@inertiajs/react';

import { Button, FieldError, Label, TextInput } from '../../components/ui';
import { GuestLayout } from '../../layouts/GuestLayout';

export default function Register() {
    return (
        <GuestLayout
            title="Create your account"
            footer={
                <>
                    Already have an account?{' '}
                    <Link href="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
                        Log in
                    </Link>
                </>
            }
        >
            <Form action="/register" method="post" className="space-y-5">
                {({ errors, processing }) => (
                    <>
                        <div>
                            <Label htmlFor="name">Name</Label>
                            <TextInput
                                id="name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                autoFocus
                                invalid={!!errors.name}
                            />
                            <FieldError>{errors.name}</FieldError>
                        </div>

                        <div>
                            <Label htmlFor="email">Email</Label>
                            <TextInput
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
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
                                autoComplete="new-password"
                                invalid={!!errors.password}
                            />
                            <FieldError>{errors.password}</FieldError>
                        </div>

                        <div>
                            <Label htmlFor="password_confirmation">Confirm password</Label>
                            <TextInput
                                id="password_confirmation"
                                name="password_confirmation"
                                type="password"
                                autoComplete="new-password"
                            />
                        </div>

                        <Button type="submit" disabled={processing} className="w-full">
                            {processing ? 'Creating account…' : 'Create account'}
                        </Button>
                    </>
                )}
            </Form>
        </GuestLayout>
    );
}
