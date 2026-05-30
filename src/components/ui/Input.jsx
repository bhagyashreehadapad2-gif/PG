import React, { forwardRef } from 'react';
import cx from 'classnames';
import './Input.css';

export const Input = forwardRef(({ className, icon: Icon, error, ...props }, ref) => {
    return (
        <div className="pg-input-wrapper">
            {Icon && <Icon className="pg-input__icon" size={20} />}
            <input
                ref={ref}
                className={cx(
                    'pg-input',
                    { 'pg-input--with-icon': !!Icon, 'pg-input--error': !!error },
                    className
                )}
                {...props}
            />
            {error && <span className="pg-input__error-msg">{error}</span>}
        </div>
    );
});

Input.displayName = 'Input';
