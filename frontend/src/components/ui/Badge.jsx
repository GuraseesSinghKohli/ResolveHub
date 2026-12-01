import React from 'react';

const variantStyles = {
  default: 'bg-[var(--surface-secondary)] text-[var(--text-secondary)] border-[var(--border-color)]',
  primary: 'bg-[#115E59]/10 text-[#115E59] border-[#115E59]/20 dark:bg-[#2DD4BF]/12 dark:text-[#2DD4BF] dark:border-[#2DD4BF]/25',
  success: 'bg-emerald-500/10 text-emerald-800 border-emerald-500/20 dark:bg-emerald-400/12 dark:text-emerald-300 dark:border-emerald-400/25',
  warning: 'bg-amber-500/10 text-amber-800 border-amber-500/20 dark:bg-amber-400/12 dark:text-amber-300 dark:border-amber-400/25',
  danger: 'bg-rose-500/10 text-rose-800 border-rose-500/20 dark:bg-rose-400/12 dark:text-rose-300 dark:border-rose-400/25',
  info: 'bg-[var(--surface-secondary)] text-[var(--text-primary)] border-[var(--border-color)]',
};

const dotStyles = {
  default: 'bg-[var(--text-muted)]',
  primary: 'bg-[#115E59] dark:bg-[#2DD4BF]',
  success: 'bg-emerald-700 dark:bg-emerald-400',
  warning: 'bg-amber-600 dark:bg-amber-400',
  danger: 'bg-rose-600 dark:bg-rose-400',
  info: 'bg-[var(--action-primary)]',
};

const sizeStyles = {
  sm: 'text-[11px] px-2 py-0.5 rounded-md gap-1.5',
  md: 'text-xs px-2.5 py-1 rounded-md gap-1.5',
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
      className={`inline-flex items-center font-medium border leading-none shrink-0 select-none ${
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
