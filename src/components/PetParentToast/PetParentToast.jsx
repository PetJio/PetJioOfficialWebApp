import React from 'react';
import { createPortal } from 'react-dom';
import './PetParentToast.css';

const PetParentToast = ({ isVisible, message, type = 'success', title, onClose }) => {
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
            className={`pet-parent-toast ${type}`}
            onClick={onClose}
            role="alert"
            aria-live="polite"
        >
            <div className="pet-parent-toast-content">
                <div>
                    <div className="pet-parent-toast-title">
                        {title || getDefaultTitle()}
                    </div>
                    <div className="pet-parent-toast-message">
                        {message}
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="pet-parent-toast-close"
                    aria-label="Close notification"
                >
                    ×
                </button>
            </div>
        </div>,
        document.body
    );
};

export default PetParentToast;