import { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/* ═══════════════════════════════════════════════════════════════════════════
   SOL 9 BUTTON COMPONENT
   
   Variants:
   - primary: off-white text on navy (main CTA)
   - secondary: outlined, navy stroke (secondary actions)
   - ghost: text only with bronze underline on hover (tertiary)
   ═══════════════════════════════════════════════════════════════════════════ */

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'default' | 'small' | 'large';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'default', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          // Base styles
          'inline-flex items-center justify-center font-ui font-medium tracking-wide uppercase transition-all duration-300 ease-out-expo',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          'disabled:pointer-events-none disabled:opacity-50',
          
          // Size variants
          size === 'small' && 'px-5 py-2.5 text-xs tracking-widest',
          size === 'default' && 'px-8 py-4 text-sm tracking-widest',
          size === 'large' && 'px-10 py-5 text-sm tracking-widest',
          
          // Style variants
          variant === 'primary' && [
            'bg-navy text-off-white border border-navy',
            'hover:bg-navy-muted hover:border-navy-muted',
          ],
          variant === 'secondary' && [
            'bg-transparent text-navy border border-navy/30',
            'hover:border-navy hover:bg-navy/5',
          ],
          variant === 'ghost' && [
            'bg-transparent text-foreground border-0 px-0 py-2',
            'relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-bronze',
            'after:scale-x-0 after:origin-right after:transition-transform after:duration-300',
            'hover:after:scale-x-100 hover:after:origin-left',
          ],
          
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
export type { ButtonProps };