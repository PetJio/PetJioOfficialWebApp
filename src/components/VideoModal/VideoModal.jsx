import React from 'react';
import { Modal } from 'flowbite-react';
import ReactPlayer from 'react-player';

const VideoModal = ({ 
    isOpen, 
    onClose, 
    videoPath, 
    title = 'Video Player',
    autoplay = true,
    controls = true,
    width = '100%',
    height = '100%'
}) => {
    return (
        <Modal show={isOpen} onClose={onClose} size="7xl" className="video-modal">
            <Modal.Header>{title}</Modal.Header>
            <Modal.Body className="p-0">
                <div className="video-container">
                    {videoPath && (
                        <ReactPlayer
                            url={videoPath}
                            playing={autoplay}
                            controls={controls}
                            width={width}
                            height={height}
                            onEnded={onClose}
                        />
                    )}
                </div>
            </Modal.Body>
        </Modal>
    );
};

export default VideoModal;