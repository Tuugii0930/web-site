"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "gold" | "ghost";
  external?: boolean;
  className?: string;
  ariaLabel?: string;
  type?: "button" | "submit";
}

const base =
  "inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[0.72rem] font-medium uppercase tracking-[0.22em] transition-colors";
const variants = {
  gold: "bg-gold text-ink hover:bg-ivory",
  ghost: "border border-gold/50 text-ivory hover:border-gold hover:bg-gold/10",
};

/** Link-or-button with Framer Motion hover/tap feedback. */
export function Button({
  children,
  href,
  onClick,
  variant = "gold",
  external,
  className,
  ariaLabel,
  type = "button",
}: ButtonProps) {
  const classes = cn(base, variants[variant], className);
  const motionProps = { whileHover: { y: -2 }, whileTap: { scale: 0.98 } };

  if (href) {
    return (
      <motion.a
        {...motionProps}
        href={href}
        onClick={onClick}
        className={classes}
        aria-label={ariaLabel}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button
      {...motionProps}
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
}
