import React from 'react';

const Button = ({
    children,
    variant = 'primary',
    size = 'medium',
    disabled = false,
    loading = false,
    onClick,
    type = 'button',
    className = '',
    icon,
    iconPosition = 'left',
    fullWidth = false,
    ...props
}) => {
    const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
    
    const variantClasses = {
        primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 disabled:bg-blue-300',
        secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500 disabled:bg-gray-100',
        success: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500 disabled:bg-green-300',
        danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 disabled:bg-red-300',
        warning: 'bg-yellow-600 text-white hover:bg-yellow-700 focus:ring-yellow-500 disabled:bg-yellow-300',
        outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white focus:ring-blue-500 disabled:border-blue-300 disabled:text-blue-300',
        ghost: 'text-blue-600 hover:bg-blue-50 focus:ring-blue-500 disabled:text-blue-300',
        link: 'text-blue-600 hover:text-blue-800 focus:ring-blue-500 disabled:text-blue-300 p-0'
    };

    const sizeClasses = {
        small: 'px-3 py-1.5 text-sm',
        medium: 'px-4 py-2 text-base',
        large: 'px-6 py-3 text-lg',
        xlarge: 'px-8 py-4 text-xl'
    };

    const combinedClasses = [
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? 'w-full' : '',
        disabled || loading ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
        className
    ].join(' ');

    const renderIcon = () => {
        if (loading) {
            return (
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            );
        }
        return icon;
    };

    return (
        <button
            type={type}
            className={combinedClasses}
            onClick={onClick}
            disabled={disabled || loading}
            {...props}
        >
            {icon && iconPosition === 'left' && (
                <span className={children ? 'mr-2' : ''}>
                    {renderIcon()}
                </span>
            )}
            
            {children}
            
            {icon && iconPosition === 'right' && (
                <span className={children ? 'ml-2' : ''}>
                    {renderIcon()}
                </span>
            )}
        </button>
    );
};

export default Button;