import React from 'react';

const variantStyles = {
  default: 'bg-[var(--surface-secondary)] text-[var(--text-secondary)] border-[var(--border-color)]',
  primary: 'bg-[var(--accent-badge-bg)] text-[var(--accent-badge-text)] border-[var(--accent-badge-border)]',
  success: 'bg-[#EAFBF5] text-[#0A5C43] border-[#7CE3C3]/60 dark:bg-[#7CE3C3]/15 dark:text-[#7CE3C3] dark:border-[#7CE3C3]/30',
  warning: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60',
  danger: 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60',
  info: 'bg-[var(--surface-secondary)] text-[var(--text-primary)] border-[var(--border-color)]',
};

const dotStyles = {
  default: 'bg-[var(--text-muted)]',
  primary: 'bg-[var(--accent-lilac)]',
  success: 'bg-[#0A5C43] dark:bg-[#7CE3C3]',
  warning: 'bg-amber-600 dark:bg-amber-400',
  danger: 'bg-rose-600 dark:bg-rose-400',
  info: 'bg-[var(--action-primary)]',
};

const sizeStyles = {
  sm: 'text-[11px] px-2 py-0.5 rounded-full gap-1',
  md: 'text-xs px-2.5 py-1 rounded-full gap-1.5',
};

export const Badge = ({
  className = '',
  variant = 'default',
  size = 'sm',
  dot = false,
  icon,
  children,
  ...props
}) => {
  return (
    <span
      className={`inline-flex items-center font-medium border leading-none shrink-0 tracking-wide select-none ${
        variantStyles[variant] || variantStyles.default
      } ${sizeStyles[size] || sizeStyles.sm} ${className}`}
      {...props}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
            dotStyles[variant] || dotStyles.default
          }`}
          aria-hidden="true"
        />
      )}
      {icon && (
        <span className="shrink-0 inline-flex items-center" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </span>
  );
};

export default Badge;
