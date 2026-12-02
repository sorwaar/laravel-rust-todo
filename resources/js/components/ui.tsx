import { type ButtonHTMLAttributes, type InputHTMLAttributes, type TextareaHTMLAttributes, forwardRef } from 'react';

function cx(...classes: Array<string | false | undefined>) {
    return classes.filter(Boolean).join(' ');
}

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

const buttonVariants: Record<ButtonVariant, string> = {
    primary:
        'bg-indigo-600 text-white hover:bg-indigo-500 focus-visible:outline-indigo-600 disabled:bg-indigo-300',
    secondary:
        'bg-white text-slate-700 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 focus-visible:outline-indigo-600',
    danger: 'bg-white text-rose-600 ring-1 ring-inset ring-rose-200 hover:bg-rose-50 focus-visible:outline-rose-600',
    ghost: 'text-slate-500 hover:text-slate-900 focus-visible:outline-indigo-600',
};

export function Button({
    variant = 'primary',
    className,
    ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
    return (
        <button
            className={cx(
                'inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
                buttonVariants[variant],
                className,
            )}
            {...props}
        />
    );
}

export const TextInput = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }>(
    function TextInput({ className, invalid, ...props }, ref) {
        return (
            <input
                ref={ref}
                className={cx(
                    'block w-full rounded-lg border-0 px-3 py-2 text-sm text-slate-900 shadow-sm ring-1 ring-inset placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-inset',
                    invalid ? 'ring-rose-300 focus:ring-rose-500' : 'ring-slate-300 focus:ring-indigo-600',
                    className,
                )}
                {...props}
            />
        );
    },
);

export const TextArea = forwardRef<
    HTMLTextAreaElement,
    TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }
>(function TextArea({ className, invalid, ...props }, ref) {
    return (
        <textarea
            ref={ref}
            className={cx(
                'block w-full resize-none rounded-lg border-0 px-3 py-2 text-sm text-slate-900 shadow-sm ring-1 ring-inset placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-inset',
                invalid ? 'ring-rose-300 focus:ring-rose-500' : 'ring-slate-300 focus:ring-indigo-600',
                className,
            )}
            {...props}
        />
    );
});

export function FieldError({ children }: { children?: string }) {
    if (!children) return null;
    return <p className="mt-1.5 text-sm text-rose-600">{children}</p>;
}

export function Label({ children, htmlFor }: { children: string; htmlFor: string }) {
    return (
        <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-slate-700">
            {children}
        </label>
    );
}
