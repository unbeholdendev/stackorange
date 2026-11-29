import type { ComponentProps, ReactNode } from "react";

type FieldProps = {
	id: string;
	label: string;
	hint?: ReactNode;
	error?: string;
};

const control =
	"w-full rounded-control border bg-ground px-4 py-3 text-base text-ink transition-colors placeholder:text-ink-muted focus:border-ink focus:shadow-[0_0_0_4px_var(--color-orange-soft)] focus:outline-none aria-invalid:border-red";

const Field = ({ id, label, hint, error, children }: FieldProps & { children: ReactNode }) => (
	<div className="flex flex-col gap-1.5">
		<label htmlFor={id} className="font-bold">
			{label}
		</label>
		{children}
		{error ? (
			<p id={`${id}-error`} className="text-red text-sm">
				{error}
			</p>
		) : (
			hint && (
				<p id={`${id}-hint`} className="text-ink-muted text-sm">
					{hint}
				</p>
			)
		)}
	</div>
);

const describedBy = (id: string, error?: string, hint?: ReactNode) =>
	error ? `${id}-error` : hint ? `${id}-hint` : undefined;

export const Input = ({
	id,
	label,
	hint,
	error,
	className = "",
	...rest
}: FieldProps & ComponentProps<"input">) => (
	<Field id={id} label={label} hint={hint} error={error}>
		<input
			id={id}
			aria-invalid={!!error}
			aria-describedby={describedBy(id, error, hint)}
			className={`${control} border-line ${className}`}
			{...rest}
		/>
	</Field>
);

export const Textarea = ({
	id,
	label,
	hint,
	error,
	className = "",
	...rest
}: FieldProps & ComponentProps<"textarea">) => (
	<Field id={id} label={label} hint={hint} error={error}>
		<textarea
			id={id}
			aria-invalid={!!error}
			aria-describedby={describedBy(id, error, hint)}
			className={`${control} border-line resize-none ${className}`}
			{...rest}
		/>
	</Field>
);
