import React from 'react';
import cx from 'classnames';
import './Card.css';

export function Card({ children, className, onClick, ...props }) {
    return (
        <div
            className={cx('pg-card', { 'pg-card--clickable': !!onClick }, className)}
            onClick={onClick}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardImage({ src, alt, className }) {
    return (
        <div className={cx('pg-card__image-container', className)}>
            <img src={src} alt={alt} className="pg-card__image" loading="lazy" />
        </div>
    );
}

export function CardContent({ children, className }) {
    return <div className={cx('pg-card__content', className)}>{children}</div>;
}
