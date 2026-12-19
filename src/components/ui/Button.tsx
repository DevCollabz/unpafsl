import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "onDark" | "onDarkOutline" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-un-700 text-white hover:bg-un-800 shadow-sm",
  secondary: "border border-un-700 text-un-700 bg-white hover:bg-un-50",
  ghost: "text-un-700 hover:bg-un-50",
  onDark: "bg-white text-un-900 hover:bg-un-50 shadow-sm",
  onDarkOutline: "border border-white/70 text-white hover:bg-white/10",
  danger: "bg-red-700 text-white hover:bg-red-800",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-3.5 text-sm",
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-12 px-6 text-base",
};

/** Shared class list so links, buttons and form submits look identical. */
export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "md", extra = "") {
  return `inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${extra}`;
}

type LinkProps = ComponentProps<typeof Link> & { variant?: ButtonVariant; size?: ButtonSize; children: ReactNode };

/** Internal (locale-aware) link styled as a button. */
export function ButtonLink({ variant, size, className = "", ...props }: LinkProps) {
  return <Link {...props} className={buttonClass(variant, size, className)} />;
}

type BtnProps = ComponentProps<"button"> & { variant?: ButtonVariant; size?: ButtonSize };

export function Button({ variant, size, className = "", type = "button", ...props }: BtnProps) {
  return <button type={type} {...props} className={buttonClass(variant, size, className)} />;
}
