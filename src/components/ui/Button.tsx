import Link from "next/link";
import React from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "danger";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkProps = BaseProps & {
  href: string;
  onClick?: () => void;
  "aria-label"?: string;
};

const variants: Record<Variant, string> = {
  primary:
    "bg-amber text-ink hover:bg-[#e4b673] border border-amber font-semibold",
  secondary:
    "bg-ivory text-ink hover:bg-[#ffffff] border border-ivory font-semibold",
  outline:
    "bg-transparent text-ivory hover:border-amber hover:text-amber border border-line font-medium",
  ghost:
    "bg-transparent text-muted hover:text-ivory hover:bg-white/[0.04] border border-transparent font-medium",
  danger:
    "bg-transparent text-muted hover:text-[#e3a08a] hover:border-[#7a4538] border border-line font-medium",
};

const sizes: Record<Size, string> = {
  sm: "text-[11px] tracking-[0.12em] px-3.5 py-2",
  md: "text-xs tracking-[0.1em] px-5 py-3",
  lg: "text-xs tracking-[0.12em] px-7 py-4",
};

const base =
  "inline-flex items-center justify-center gap-2 uppercase transition-all duration-200 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed select-none";

export function Button(props: ButtonProps | LinkProps) {
  const { variant = "primary", size = "md", className = "", children } = props;
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes} onClick={props.onClick} aria-label={props["aria-label"]}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...rest } =
    props as ButtonProps;
  void _v;
  void _s;
  void _c;
  void _ch;

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
