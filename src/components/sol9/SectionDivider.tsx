import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/* ═══════════════════════════════════════════════════════════════════════════
   SOL 9 SECTION DIVIDER COMPONENT
   
   Variants:
   - full: full-width subtle line
   - accent: short bronze rule
   - spaced: full-width with vertical spacing
   ═══════════════════════════════════════════════════════════════════════════ */

interface SectionDividerProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'full' | 'accent' | 'spaced';
  width?: 'sm' | 'md' | 'lg';
}

const SectionDivider = forwardRef<HTMLDivElement, SectionDividerProps>(
  ({ className, variant = 'full', width = 'md', ...props }, ref) => {
    const widthClass =
      width === 'sm' ? 'w-12' : width === 'lg' ? 'w-24' : 'w-[72px]';
    return (
      <div
        ref={ref}
        className={cn(
          variant === 'full' && 'w-full h-px bg-border',
          variant === 'accent' && 'w-16 h-0.5 bg-bronze',
          variant === 'spaced' && 'w-full h-px bg-border my-12 md:my-16',
          className
        )}
        {...props}
      />
    );
  }
);

SectionDivider.displayName = 'SectionDivider';

export { SectionDivider };
export type { SectionDividerProps };