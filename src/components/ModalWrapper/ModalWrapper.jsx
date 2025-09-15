import React from 'react';
import { Modal } from 'flowbite-react';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';
import Button from '../Button/Button';

const ModalWrapper = ({
    isOpen,
    onClose,
    title,
    children,
    size = 'lg',
    loading = false,
    footer,
    hideCloseButton = false,
    className = '',
    ...props
}) => {
    return (
        <Modal 
            show={isOpen} 
            onClose={onClose} 
            size={size}
            className={`modal-wrapper ${className}`}
            {...props}
        >
            {title && (
                <Modal.Header className="modal-header">
                    {title}
                </Modal.Header>
            )}
            
            <Modal.Body className="modal-body relative">
                {loading ? (
                    <div className="flex items-center justify-center py-8">
                        <LoadingSpinner size="large" text="Please wait..." />
                    </div>
                ) : (
                    children
                )}
            </Modal.Body>
            
            {footer && (
                <Modal.Footer className="modal-footer">
                    {footer}
                </Modal.Footer>
            )}
        </Modal>
    );
};

// Predefined modal types for common use cases
export const ConfirmModal = ({ 
    isOpen, 
    onClose, 
    onConfirm, 
    title = 'Confirm Action', 
    message = 'Are you sure you want to proceed?',
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    confirmVariant = 'primary',
    loading = false
}) => {
    return (
        <ModalWrapper
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            size="md"
            footer={
                <div className="flex space-x-2">
                    <Button
                        variant="secondary"
                        onClick={onClose}
                        disabled={loading}
                    >
                        {cancelText}
                    </Button>
                    <Button
                        variant={confirmVariant}
                        onClick={onConfirm}
                        loading={loading}
                    >
                        {confirmText}
                    </Button>
                </div>
            }
        >
            <p className="text-gray-700">{message}</p>
        </ModalWrapper>
    );
};

export const AlertModal = ({
    isOpen,
    onClose,
    title = 'Alert',
    message = '',
    type = 'info',
    buttonText = 'OK'
}) => {
    const typeColors = {
        info: 'text-blue-600',
        success: 'text-green-600',
        warning: 'text-yellow-600',
        error: 'text-red-600'
    };

    return (
        <ModalWrapper
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            size="md"
            footer={
                <Button onClick={onClose}>
                    {buttonText}
                </Button>
            }
        >
            <p className={`${typeColors[type]} font-medium`}>
                {message}
            </p>
        </ModalWrapper>
    );
};

export default ModalWrapper;