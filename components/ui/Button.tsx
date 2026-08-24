import React from 'react';
import Link from 'next/link';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-medium text-xs uppercase tracking-wider select-none whitespace-nowrap transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0c10] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-red-600 hover:bg-red-700 active:bg-red-800 text-white border border-red-600 hover:border-red-700 active:border-red-800',
        secondary:
          'bg-[#161a22] hover:bg-zinc-800 active:bg-[#11141a] text-zinc-200 hover:text-white border border-zinc-800 hover:border-zinc-700 active:border-zinc-800',
        secondaryRedHover:
          'bg-[#161a22] hover:bg-zinc-800 active:bg-[#11141a] text-zinc-200 hover:text-white border border-zinc-800 hover:border-red-600/50 active:border-zinc-800',
        quiet:
          'bg-transparent hover:bg-white/5 active:bg-white/10 text-zinc-400 hover:text-white border border-transparent',
        quietRed:
          'bg-transparent hover:bg-red-600/10 active:bg-red-600/20 text-zinc-400 hover:text-red-400 border border-transparent',
        outline:
          'bg-transparent hover:bg-white/5 active:bg-white/10 text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-700',
        whatsapp:
          'bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white border border-emerald-600 hover:border-emerald-700',
        destructive:
          'bg-red-950/60 hover:bg-red-900/80 active:bg-red-950 text-red-400 hover:text-red-300 border border-red-800/60 hover:border-red-700',
      },
      size: {
        sm: 'h-9 px-3.5 rounded-[8px] text-[11px] font-semibold',
        md: 'h-10 px-4 rounded-[8px] text-xs font-semibold',
        lg: 'h-11 px-5 rounded-[8px] text-xs font-bold tracking-widest',
        iconSm: 'h-9 w-9 p-0 rounded-[8px] flex items-center justify-center shrink-0',
        iconMd: 'h-10 w-10 p-0 rounded-[8px] flex items-center justify-center shrink-0',
        iconLg: 'h-11 w-11 p-0 rounded-[8px] flex items-center justify-center shrink-0',
      },
      fullWidth: {
        true: 'w-full',
        false: 'w-auto',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      fullWidth: false,
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  href?: string;
  target?: string;
  rel?: string;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      href,
      target,
      rel,
      icon,
      iconRight,
      loading,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const content = (
      <>
        {loading ? (
          <svg
            className="animate-spin -ml-0.5 mr-1.5 h-3.5 w-3.5 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : (
          icon && <span className="inline-flex shrink-0 items-center justify-center">{icon}</span>
        )}
        {children && <span>{children}</span>}
        {iconRight && !loading && (
          <span className="inline-flex shrink-0 items-center justify-center">{iconRight}</span>
        )}
      </>
    );

    const classes = cn(buttonVariants({ variant, size, fullWidth }), className);

    if (href) {
      const isExternal = href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:');

      if (isExternal) {
        return (
          <a
            href={href}
            target={target || (href.startsWith('http') ? '_blank' : undefined)}
            rel={rel || (href.startsWith('http') ? 'noopener noreferrer' : undefined)}
            className={classes}
            role="button"
          >
            {content}
          </a>
        );
      }

      return (
        <Link href={href} className={classes} role="button">
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={classes}
        {...props}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = 'Button';
