import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/* ═══════════════════════════════════════════════════════════════════════════
   SOL 9 INPUT COMPONENTS
   
   Text inputs and textareas with bronze focus state
   ═══════════════════════════════════════════════════════════════════════════ */

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          'w-full px-4 py-4 font-ui text-base bg-transparent text-foreground',
          'border border-border transition-colors duration-200',
          'placeholder:text-muted-foreground',
          'hover:border-muted-foreground',
          'focus:outline-none focus:border-bronze',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          'w-full px-4 py-4 font-ui text-base bg-transparent text-foreground',
          'border border-border transition-colors duration-200',
          'placeholder:text-muted-foreground',
          'hover:border-muted-foreground',
          'focus:outline-none focus:border-bronze',
          'disabled:cursor-not-allowed disabled:opacity-50',
          'min-h-[120px] resize-y',
          className
        )}
        {...props}
      />
    );
  }
);

Textarea.displayName = 'Textarea';

export { Input, Textarea };
export type { InputProps, TextareaProps };