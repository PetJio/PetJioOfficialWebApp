import React from 'react';
import { Modal } from 'flowbite-react';
import PetJioVideo from '../../assets/video/Petjio.mp4';

const VideoModal = ({ displayVideo, setDisplayVideo }) => {
    return (
        <Modal size="2xl" show={displayVideo} onClose={() => setDisplayVideo(false)}>
            <Modal.Header className="border-0 absolute right-10 top-10 bg-white rounded-lg p-0 pop_title">
                &nbsp;
            </Modal.Header>
            <Modal.Body>
                <div className="w-full lg:w-full">
                    <h1 className="text-center font-medium text-xl lg:text-[25px] leading-[45px] text-black pb-4 lg:pb-6">
                        Our App's Demo Video
                    </h1>
                    <div className="flex justify-center">
                        <video className="w-full max-w-[267px] rounded-[30px]" controls autoPlay>
                            <source src={PetJioVideo} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </div>
            </Modal.Body>
        </Modal>
    );
};

export default VideoModal;
