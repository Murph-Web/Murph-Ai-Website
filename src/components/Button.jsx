import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        primary: "bg-murph-accent text-murph-main hover:bg-murph-secondary hover:shadow-lg hover:shadow-murph-accent/20",
        secondary: "bg-murph-light text-murph-text border border-murph-muted/20 hover:border-murph-accent/50 hover:bg-murph-light/80",
        outline: "border-2 border-murph-accent text-murph-accent hover:bg-murph-accent hover:text-murph-main",
        ghost: "text-murph-text hover:bg-murph-light hover:text-murph-accent",
    };

    const sizes = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-5 py-2.5 text-base",
        lg: "px-8 py-3.5 text-lg",
    };

    return (
        <button
            className={twMerge(baseStyles, variants[variant], sizes[size], className)}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
