import React from 'react';
import cx from 'classnames';
import './Button.css';

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className, 
  fullWidth = false,
  icon: Icon,
  ...props 
}) {
  return (
    <button
      className={cx(
        'pg-btn',
        `pg-btn--${variant}`,
        `pg-btn--${size}`,
        { 'pg-btn--full': fullWidth },
        className
      )}
      {...props}
    >
      {Icon && <Icon className="pg-btn__icon" size={size === 'sm' ? 16 : 20} />}
      {children}
    </button>
  );
}
