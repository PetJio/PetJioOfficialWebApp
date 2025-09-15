import React from 'react';

const LoadingSpinner = ({ 
    size = 'medium', 
    color = 'primary', 
    overlay = false,
    text = 'Loading...'
}) => {
    const sizeClasses = {
        small: 'w-4 h-4',
        medium: 'w-8 h-8',
        large: 'w-12 h-12',
        xlarge: 'w-16 h-16'
    };

    const colorClasses = {
        primary: 'text-blue-600',
        secondary: 'text-gray-600',
        success: 'text-green-600',
        danger: 'text-red-600',
        warning: 'text-yellow-600',
        white: 'text-white'
    };

    const Spinner = () => (
        <div className="loading-spinner-container flex flex-col items-center justify-center">
            <div 
                className={`animate-spin rounded-full border-2 border-gray-200 border-t-current ${sizeClasses[size]} ${colorClasses[color]}`}
            />
            {text && (
                <p className={`mt-2 text-sm ${colorClasses[color]}`}>
                    {text}
                </p>
            )}
        </div>
    );

    if (overlay) {
        return (
            <div className="loading-overlay fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg p-6 shadow-xl">
                    <Spinner />
                </div>
            </div>
        );
    }

    return <Spinner />;
};

export default LoadingSpinner;