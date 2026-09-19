import { forwardRef, ImgHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/* ═══════════════════════════════════════════════════════════════════════════
   SOL 9 IMAGE FRAME COMPONENT
   
   Variants:
   - base: simple frame with zoom on hover
   - accent: bronze bottom-left rule on hover
   - overlay: gradient overlay for text placement
   ═══════════════════════════════════════════════════════════════════════════ */

interface ImageFrameProps extends ImgHTMLAttributes<HTMLImageElement> {
  variant?: 'base' | 'accent' | 'overlay';
  aspectRatio?: 'square' | 'portrait' | 'landscape' | 'wide';
  warm?: boolean;
}

const ImageFrame = forwardRef<HTMLDivElement, ImageFrameProps>(
  ({ className, variant = 'base', aspectRatio = 'landscape', warm = true, src, alt, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'relative overflow-hidden bg-surface',
          
          // Aspect ratios
          aspectRatio === 'square' && 'aspect-square',
          aspectRatio === 'portrait' && 'aspect-[3/4]',
          aspectRatio === 'landscape' && 'aspect-[4/3]',
          aspectRatio === 'wide' && 'aspect-[16/9]',
          
          // Variant-specific wrapper styles
          variant === 'accent' && [
            'after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-bronze',
            'after:transition-[width] after:duration-500 after:ease-out-expo',
            'hover:after:w-1/3',
          ],
          variant === 'overlay' && [
            'after:absolute after:inset-0',
            'after:bg-gradient-to-t after:from-navy-deep/80 after:via-navy-deep/30 after:to-transparent',
          ],
          
          className
        )}
      >
        <img
          src={src}
          alt={alt || ''}
          className={cn(
            'w-full h-full object-cover transition-transform duration-500 ease-out-expo',
            'group-hover:scale-103 hover:scale-103',
            warm && 'sepia-[0.05] saturate-[0.95] brightness-[0.98]',
          )}
          {...props}
        />
      </div>
    );
  }
);

ImageFrame.displayName = 'ImageFrame';

export { ImageFrame };
export type { ImageFrameProps };