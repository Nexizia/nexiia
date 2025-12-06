import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary text-white hover:bg-primary-light hover:shadow-glow',
        destructive: 'bg-danger text-white hover:bg-danger-light hover:shadow-glow-danger',
        outline: 'border border-white/10 bg-transparent text-text-primary hover:bg-white/5 hover:border-primary/50',
        secondary: 'bg-bg-elevated text-text-primary hover:bg-bg-card border border-white/10',
        ghost: 'text-text-secondary hover:text-text-primary hover:bg-white/5',
        link: 'text-primary-light underline-offset-4 hover:underline',
        success: 'bg-success text-white hover:bg-success-light hover:shadow-glow-success',
        warning: 'bg-warning text-bg-primary hover:bg-warning-light hover:shadow-glow-warning',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-8 rounded-md px-3 text-xs',
        lg: 'h-12 rounded-md px-6 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
