import React from 'react';

const paddingStyles = {
  none: 'p-0',
  sm: 'p-3 sm:p-4',
  md: 'p-4 sm:p-6',
  lg: 'p-6 sm:p-8',
};

export const Card = ({
  className = '',
  header,
  footer,
  title,
  description,
  padding = 'md',
  hover = false,
  children,
  ...props
}) => {
  const hasStructuredHeader = header || title || description;

  return (
    <div
      className={`bg-[var(--surface-card)] text-[var(--text-primary)] rounded-2xl border border-[var(--border-color)] shadow-xs transition-all duration-200 ${
        hover
          ? 'hover:border-[var(--border-color)]/80 hover:shadow-sm hover:-translate-y-0.5'
          : ''
      } ${className}`}
      {...props}
    >
      {hasStructuredHeader && (
        <div className="px-5 py-4 border-b border-[var(--border-color)]">
          {header}
          {title && (
            <h3 className="text-base font-semibold leading-none tracking-tight text-[var(--text-primary)]">
              {title}
            </h3>
          )}
          {description && (
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              {description}
            </p>
          )}
        </div>
      )}

      <div className={paddingStyles[padding] || paddingStyles.md}>{children}</div>

      {footer && (
        <div className="px-5 py-3.5 bg-[var(--surface-secondary)] border-t border-[var(--border-color)] rounded-b-xl flex items-center justify-between gap-3">
          {footer}
        </div>
      )}
    </div>
  );
};

export const CardHeader = ({ className = '', ...props }) => (
  <div
    className={`px-5 py-4 border-b border-[var(--border-color)] flex flex-col gap-1.5 ${className}`}
    {...props}
  />
);

export const CardTitle = ({ className = '', ...props }) => (
  <h3
    className={`text-base font-semibold leading-none tracking-tight text-[var(--text-primary)] ${className}`}
    {...props}
  />
);

export const CardDescription = ({ className = '', ...props }) => (
  <p className={`text-sm text-[var(--text-secondary)] ${className}`} {...props} />
);

export const CardContent = ({ className = '', ...props }) => (
  <div className={`p-5 sm:p-6 ${className}`} {...props} />
);

export const CardFooter = ({ className = '', ...props }) => (
  <div
    className={`px-5 py-3.5 bg-[var(--surface-secondary)] border-t border-[var(--border-color)] rounded-b-xl flex items-center gap-3 ${className}`}
    {...props}
  />
);

export default Card;
