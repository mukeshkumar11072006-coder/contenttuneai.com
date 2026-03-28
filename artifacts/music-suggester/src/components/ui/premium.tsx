import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export const GlassCard = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { glow?: boolean }>(
  ({ className, glow = false, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "glass-panel rounded-2xl p-6",
        glow && "hover-glow hover:-translate-y-1",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);
GlassCard.displayName = "GlassCard";

export const GradientButton = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' }>(
  ({ className, variant = 'primary', children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(
          "relative inline-flex h-12 items-center justify-center overflow-hidden rounded-xl px-8 font-medium text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95",
          variant === 'primary' && "bg-gradient-to-r from-primary via-secondary to-accent shadow-[0_0_20px_-5px_rgba(168,85,247,0.5)] hover:shadow-[0_0_30px_-5px_rgba(168,85,247,0.8)] hover:scale-[1.02]",
          variant === 'secondary' && "bg-white/10 border border-white/20 hover:bg-white/20",
          variant === 'outline' && "bg-transparent border-2 border-primary text-primary hover:bg-primary/10",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
GradientButton.displayName = "GradientButton";

export const PremiumInput = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        className={cn(
          "flex h-12 w-full rounded-xl glass-input px-4 py-2 text-sm text-foreground file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
PremiumInput.displayName = "PremiumInput";

export const PremiumTextarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[120px] w-full rounded-xl glass-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 resize-none",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
PremiumTextarea.displayName = "PremiumTextarea";

export const Badge = ({ children, className, variant = 'default' }: { children: React.ReactNode, className?: string, variant?: 'default' | 'accent' | 'secondary' }) => (
  <span className={cn(
    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
    variant === 'default' && "bg-primary/20 text-primary border border-primary/30",
    variant === 'accent' && "bg-accent/20 text-accent border border-accent/30",
    variant === 'secondary' && "bg-secondary/20 text-secondary border border-secondary/30",
    className
  )}>
    {children}
  </span>
);
