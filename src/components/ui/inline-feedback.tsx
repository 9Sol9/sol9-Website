import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface InlineFeedbackProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  className?: string;
  icon?: ReactNode;
}

const typeStyles = {
  success: {
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
    text: 'text-green-700 dark:text-green-400',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
  },
  error: {
    bg: 'bg-destructive/10',
    border: 'border-destructive/20',
    text: 'text-destructive',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
  },
  warning: {
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    text: 'text-amber-700 dark:text-amber-400',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
  },
  info: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    text: 'text-blue-700 dark:text-blue-400',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
};

export const InlineFeedback = ({ type, message, className, icon }: InlineFeedbackProps) => {
  const styles = typeStyles[type];
  
  return (
    <div 
      className={cn(
        'flex items-center gap-2 px-4 py-3 rounded border text-sm',
        styles.bg,
        styles.border,
        styles.text,
        className
      )}
      role={type === 'error' ? 'alert' : 'status'}
    >
      {icon || styles.icon}
      <span>{message}</span>
    </div>
  );
};

interface FormFeedbackProps {
  type: 'success' | 'error';
  message: string;
  className?: string;
}

export const FormFeedback = ({ type, message, className }: FormFeedbackProps) => {
  return (
    <p 
      className={cn(
        'text-sm mt-1',
        type === 'error' ? 'text-destructive' : 'text-highlight',
        className
      )}
      role={type === 'error' ? 'alert' : 'status'}
    >
      {message}
    </p>
  );
};
