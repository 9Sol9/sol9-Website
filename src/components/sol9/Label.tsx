import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/* ═══════════════════════════════════════════════════════════════════════════
   SOL 9 LABEL COMPONENT
   
   Small uppercase label with bronze color for section markers
   ═══════════════════════════════════════════════════════════════════════════ */

interface LabelProps extends HTMLAttributes<HTMLSpanElement> {}

const Label = forwardRef<HTMLSpanElement, LabelProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-block font-ui text-sm font-medium tracking-[0.12em] uppercase text-highlight',
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Label.displayName = 'Label';

export { Label };
export type { LabelProps };