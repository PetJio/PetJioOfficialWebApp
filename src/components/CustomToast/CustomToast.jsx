import React from 'react';
import { createPortal } from 'react-dom';
import './CustomToast.css';

const CustomToast = ({ isVisible, message, type = 'success', title, onClose }) => {
    if (!isVisible) return null;

    const getDefaultTitle = () => {
        const titles = {
            success: 'Success',
            error: 'Error',
            info: 'Info',
            celebration: 'Welcome to PetJio!'
        };
        return titles[type] || 'Notification';
    };

    return createPortal(
        <div
            className={`custom-toast ${type}`}
            onClick={onClose}
            role="alert"
            aria-live="polite"
        >
            <div className="custom-toast-content">
                <div>
                    <div className="custom-toast-title">
                        {title || getDefaultTitle()}
                    </div>
                    <div className="custom-toast-message">
                        {message}
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="custom-toast-close"
                    aria-label="Close notification"
                >
                    ×
                </button>
            </div>
        </div>,
        document.body
    );
};

export default CustomToast;