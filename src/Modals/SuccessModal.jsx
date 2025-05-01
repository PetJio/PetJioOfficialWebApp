import { Modal } from 'flowbite-react';
import { CheckCircle } from 'lucide-react';
import React from 'react';

const SuccessModal = ({ show, onClose, message }) => {
    return (
        <Modal show={show} onClose={onClose} position="center" className="custom-modal">
            <Modal.Header className="border-0" />
            <Modal.Body>
                <div className="text-center p-4 max-w-sm mx-auto">
                    <div className="animate-bounce mb-3">
                        <CheckCircle className="mx-auto text-green-500" size={70} />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mt-4">
                        🎉 Congratulations! 🎉
                    </h3>
                    <p className="text-gray-600 mt-2">{message}</p>
                    <div className="mt-8">
                        <button
                            onClick={onClose}
                            className="bg-gradient-to-r from-green-500 to-teal-400 hover:from-green-600 hover:to-teal-500 text-white font-medium py-2.5 px-6 rounded-lg transition-all shadow-md hover:shadow-lg"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </Modal.Body>
        </Modal>
    );
};

export default SuccessModal;
