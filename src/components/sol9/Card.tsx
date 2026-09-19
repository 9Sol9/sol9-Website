import { forwardRef, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/* ═══════════════════════════════════════════════════════════════════════════
   SOL 9 CARD COMPONENT
   
   Variants:
   - base: simple card with subtle border
   - accent: card with bronze top-left corner rule on hover
   - elevated: slightly raised with shadow
   ═══════════════════════════════════════════════════════════════════════════ */

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'base' | 'accent' | 'elevated';
  padding?: 'none' | 'default' | 'large';
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'base', padding = 'default', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'relative bg-card border border-border-subtle transition-all duration-300 ease-out-expo',
          
          // Padding variants
          padding === 'none' && 'p-0',
          padding === 'default' && 'p-6 md:p-8',
          padding === 'large' && 'p-8 md:p-12',
          
          // Style variants
          variant === 'base' && 'hover:border-border',
          variant === 'accent' && [
            'overflow-hidden',
            'before:absolute before:top-0 before:left-0 before:w-0 before:h-0.5 before:bg-bronze',
            'before:transition-[width] before:duration-300 before:ease-out-expo',
            'hover:before:w-12 hover:border-border',
          ],
          variant === 'elevated' && [
            'shadow-sm hover:shadow-md hover:border-border',
          ],
          
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

/* Card subcomponents */
const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('mb-4', className)} {...props} />
  )
);
CardHeader.displayName = 'CardHeader';

const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn('display-item text-card-foreground', className)} {...props} />
  )
);
CardTitle.displayName = 'CardTitle';

const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn('body-small mt-2', className)} {...props} />
  )
);
CardDescription.displayName = 'CardDescription';

const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('', className)} {...props} />
  )
);
CardContent.displayName = 'CardContent';

export { Card, CardHeader, CardTitle, CardDescription, CardContent };
export type { CardProps };