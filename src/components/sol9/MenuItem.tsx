import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/* ═══════════════════════════════════════════════════════════════════════════
   SOL 9 MENU ITEM COMPONENT
   
   For pizza lists, wine lists, small plates etc.
   Bronze border accent on hover, name highlight on hover.
   ═══════════════════════════════════════════════════════════════════════════ */

interface MenuItemProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  description?: string;
  price?: string;
  tag?: string;
}

const MenuItem = forwardRef<HTMLDivElement, MenuItemProps>(
  ({ className, name, description, price, tag, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'group flex justify-between items-start gap-4 py-4',
          'border-b border-border-subtle transition-colors duration-200',
          'hover:border-bronze/40',
          className
        )}
        {...props}
      >
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h4 className="font-secondary text-lg text-foreground transition-colors duration-200 group-hover:text-highlight">
              {name}
            </h4>
            {tag && (
              <span className="text-xs font-medium tracking-wide uppercase text-highlight">
                {tag}
              </span>
            )}
          </div>
          {description && (
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        {price && (
          <span className="text-sm font-medium text-foreground whitespace-nowrap">
            {price}
          </span>
        )}
      </div>
    );
  }
);

MenuItem.displayName = 'MenuItem';

export { MenuItem };
export type { MenuItemProps };