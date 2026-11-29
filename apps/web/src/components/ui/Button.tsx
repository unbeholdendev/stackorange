import type { ComponentProps } from "react";

const base =
	"inline-flex min-h-12 items-center justify-center gap-2 rounded-control px-5 font-bold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50 not-disabled:cursor-pointer";

export const buttonVariants = {
	primary: `${base} bg-orange text-ink hover:not-disabled:bg-orange-strong`,
	secondary: `${base} bg-surface text-ink hover:not-disabled:bg-surface-strong`,
	ghost: `${base} text-ink-muted hover:not-disabled:bg-surface hover:not-disabled:text-ink`,
};

type Props = ComponentProps<"button"> & { variant?: keyof typeof buttonVariants };

export const Button = ({
	className = "",
	variant = "primary",
	type = "button",
	...rest
}: Props) => <button type={type} className={`${buttonVariants[variant]} ${className}`} {...rest} />;
