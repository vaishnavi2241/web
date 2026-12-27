import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[#D7B98E]';

    const variants = {
      primary:
        'bg-[#142B35] text-white hover:bg-[#1e3d4b] shadow-sm hover:shadow-md active:scale-[0.98]',
      secondary:
        'bg-[#D7B98E] text-[#142B35] hover:bg-[#c9a878] shadow-sm active:scale-[0.98]',
      outline:
        'border border-[#142B35]/20 bg-white text-[#142B35] hover:border-[#142B35] hover:bg-[#F7F6F2]',
      ghost: 'text-[#263B43] hover:bg-[#142B35]/5 hover:text-[#142B35]',
      danger: 'bg-red-600 text-white hover:bg-red-700',
    };

    const sizes = {
      sm: 'h-9 px-3.5 text-xs',
      md: 'h-11 px-5 text-sm',
      lg: 'h-12 px-7 text-base',
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
