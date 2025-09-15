import React from 'react';
import { Modal } from 'flowbite-react';
import { IoClose, IoArrowBack } from 'react-icons/io5';
import {
    LoginImg,
    users_register,
    warrior_register,
    services_register,
    banner_content_top_shape01,
    LoginImg as LoginImage,
    gallery_banner_pic,
    service_banner_pic,
    DeliveryPartner,
} from '../../assets/images/images.jsx';

const RegisterModals = ({
    openRegisterAsModal,
    setOpenRegisterAsModal,
    handleSignup,
    handleRegisterAsServicesModal,
    openRegisterAsServiceModal,
    setOpenRegisterAsServiceModal,
    handleBackServiceRegisterModal,
    handleRegisterAsServicesItemModal,
    openRegisterAsServiceItemModal,
    setOpenRegisterAsServiceItemModal,
    openRegistrationModal,
    setOpenRegistrationModal,
    openLoginModal,
    setOpenLoginModal,
    serviceType,
    setServiceType,
    users_register_img,
    warrior_register_img,
    services_register_img,
}) => {
    return (
        <>
            {/* Enhanced Register As Modal */}
            {openRegisterAsModal && (
                <>
                    {/* Custom Modal Backdrop */}
                    <div
                        className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm"
                        onClick={() => setOpenRegisterAsModal(false)}
                    />

                    {/* Modal Container */}
                    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
                        <div 
                            className="relative w-full max-w-6xl bg-gradient-to-br from-[#f1d9ff] via-[#ffeef9] to-[#ffe6f7] 
                                       rounded-2xl sm:rounded-3xl md:rounded-[2.5rem] shadow-2xl overflow-hidden
                                       max-h-[calc(100vh-32px)] flex flex-col animate-fadeIn"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setOpenRegisterAsModal(false)}
                                className="absolute top-4 right-4 z-[10001]
                                         bg-white/95 hover:bg-white rounded-full p-2.5
                                         shadow-xl transition-all duration-300 hover:scale-110 hover:rotate-90
                                         border-2 border-[#ff59d8]/20 hover:border-[#ff59d8]/40"
                            >
                                <IoClose className="text-2xl text-[#ff59d8]" />
                            </button>

                            {/* Main Content */}
                            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
                                {/* Left Content */}
                                <div className="flex-1 flex items-center justify-center p-6 md:p-8 lg:p-12">
                                    <div className="w-full max-w-lg text-center">
                                        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-[#58b9d0] to-[#ff59d8] bg-clip-text text-transparent mb-8 lg:mb-12">
                                            Register As
                                        </h1>
                                        
                                        {/* Registration Options - 2x2 Grid */}
                                        <div className="space-y-4">
                                            {/* First Row */}
                                            <div className="flex gap-4 justify-center items-center">
                                                <button 
                                                    onClick={() => handleSignup('USER')} 
                                                    className="group relative overflow-hidden rounded-2xl border-3 border-gray-200 hover:border-[#58b9d0] 
                                                             transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white/50 backdrop-blur-sm"
                                                >
                                                    <img src={users_register_img || users_register} alt="User Registration" className="w-full h-auto" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-[#58b9d0]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                                </button>
                                                <button 
                                                    onClick={() => handleSignup('WARRIOR')} 
                                                    className="group relative overflow-hidden rounded-2xl border-3 border-gray-200 hover:border-[#ff59d8] 
                                                             transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white/50 backdrop-blur-sm"
                                                >
                                                    <img src={warrior_register_img || warrior_register} alt="Warrior Registration" className="w-full h-auto" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-[#ff59d8]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                                </button>
                                            </div>
                                            {/* Second Row */}
                                            <div className="flex gap-4 justify-center items-center">
                                                <button 
                                                    onClick={() => handleRegisterAsServicesModal()} 
                                                    className="group relative overflow-hidden rounded-2xl border-3 border-gray-200 hover:border-[#58b9d0] 
                                                             transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white/50 backdrop-blur-sm"
                                                >
                                                    <img src={services_register_img || services_register} alt="Services Registration" className="w-full h-auto" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-[#58b9d0]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                                </button>
                                                <button 
                                                    onClick={() => handleSignup('DELIVERY_PARTNER')} 
                                                    className="group relative overflow-hidden rounded-2xl border-3 border-gray-200 hover:border-[#ff59d8] 
                                                             transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white/50 backdrop-blur-sm"
                                                >
                                                    <img src={DeliveryPartner} alt="Delivery Partner Registration" className="w-full h-auto" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-[#ff59d8]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Right Image */}
                                <div className="hidden lg:block lg:w-1/2 relative">
                                    <img src={LoginImage} alt="Login Background" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#f1d9ff]/30" />
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* Enhanced Service Selection Modal */}
            {openRegisterAsServiceModal && (
                <>
                    {/* Custom Modal Backdrop */}
                    <div
                        className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm"
                        onClick={() => setOpenRegisterAsServiceModal(false)}
                    />

                    {/* Modal Container */}
                    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
                        <div 
                            className="relative w-full max-w-7xl bg-gradient-to-br from-[#f1d9ff] via-[#ffeef9] to-[#ffe6f7] 
                                       rounded-2xl sm:rounded-3xl md:rounded-[2.5rem] shadow-2xl overflow-hidden
                                       max-h-[calc(100vh-32px)] flex flex-col animate-fadeIn"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setOpenRegisterAsServiceModal(false)}
                                className="absolute top-4 right-4 z-[10001]
                                         bg-white/95 hover:bg-white rounded-full p-2.5
                                         shadow-xl transition-all duration-300 hover:scale-110 hover:rotate-90
                                         border-2 border-[#ff59d8]/20 hover:border-[#ff59d8]/40"
                            >
                                <IoClose className="text-2xl text-[#ff59d8]" />
                            </button>

                            {/* Back Button */}
                            <button
                                onClick={handleBackServiceRegisterModal}
                                className="absolute top-4 left-4 z-[10001]
                                         bg-white/95 hover:bg-white rounded-full p-2.5
                                         shadow-xl transition-all duration-300 hover:scale-110
                                         border-2 border-[#58b9d0]/20 hover:border-[#58b9d0]/40"
                            >
                                <IoArrowBack className="text-2xl text-[#58b9d0]" />
                            </button>

                            {/* Main Content */}
                            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
                                {/* Left Content */}
                                <div className="flex-1 flex items-center justify-center p-6 md:p-8 lg:p-12">
                                    <div className="w-full max-w-4xl text-center">
                                        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-[#58b9d0] to-[#ff59d8] bg-clip-text text-transparent mb-8 lg:mb-12">
                                            Choose Your Service
                                        </h1>
                                        
                                        {/* Service Options Grid */}
                                        <div className="space-y-4">
                                            {/* Row 1 */}
                                            <div className="flex gap-3 justify-center items-center flex-wrap">
                                                <button 
                                                    onClick={() => handleRegisterAsServicesItemModal('VET')} 
                                                    className="group relative overflow-hidden rounded-xl border-2 border-gray-200 hover:border-[#58b9d0] 
                                                             transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white/50 backdrop-blur-sm w-28 h-28 flex items-center justify-center"
                                                >
                                                    <img src={service_banner_pic} alt="Veterinary" className="w-full h-full object-cover rounded-lg" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-[#58b9d0]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                                                    <span className="absolute bottom-1 text-xs font-semibold text-white bg-[#58b9d0]/80 px-2 py-1 rounded">VET</span>
                                                </button>
                                                <button 
                                                    onClick={() => handleRegisterAsServicesItemModal('GROOMING')} 
                                                    className="group relative overflow-hidden rounded-xl border-2 border-gray-200 hover:border-[#ff59d8] 
                                                             transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white/50 backdrop-blur-sm w-28 h-28 flex items-center justify-center"
                                                >
                                                    <img src={service_banner_pic} alt="Grooming" className="w-full h-full object-cover rounded-lg" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-[#ff59d8]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                                                    <span className="absolute bottom-1 text-xs font-semibold text-white bg-[#ff59d8]/80 px-2 py-1 rounded">GROOMING</span>
                                                </button>
                                                <button 
                                                    onClick={() => handleRegisterAsServicesItemModal('TRAINING')} 
                                                    className="group relative overflow-hidden rounded-xl border-2 border-gray-200 hover:border-[#58b9d0] 
                                                             transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white/50 backdrop-blur-sm w-28 h-28 flex items-center justify-center"
                                                >
                                                    <img src={service_banner_pic} alt="Training" className="w-full h-full object-cover rounded-lg" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-[#58b9d0]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                                                    <span className="absolute bottom-1 text-xs font-semibold text-white bg-[#58b9d0]/80 px-2 py-1 rounded">TRAINING</span>
                                                </button>
                                            </div>
                                            
                                            {/* Row 2 */}
                                            <div className="flex gap-3 justify-center items-center flex-wrap">
                                                <button 
                                                    onClick={() => handleRegisterAsServicesItemModal('BOARDING')} 
                                                    className="group relative overflow-hidden rounded-xl border-2 border-gray-200 hover:border-[#ff59d8] 
                                                             transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white/50 backdrop-blur-sm w-28 h-28 flex items-center justify-center"
                                                >
                                                    <img src={service_banner_pic} alt="Boarding" className="w-full h-full object-cover rounded-lg" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-[#ff59d8]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                                                    <span className="absolute bottom-1 text-xs font-semibold text-white bg-[#ff59d8]/80 px-2 py-1 rounded">BOARDING</span>
                                                </button>
                                                <button 
                                                    onClick={() => handleRegisterAsServicesItemModal('WALKING')} 
                                                    className="group relative overflow-hidden rounded-xl border-2 border-gray-200 hover:border-[#58b9d0] 
                                                             transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white/50 backdrop-blur-sm w-28 h-28 flex items-center justify-center"
                                                >
                                                    <img src={service_banner_pic} alt="Walking" className="w-full h-full object-cover rounded-lg" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-[#58b9d0]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                                                    <span className="absolute bottom-1 text-xs font-semibold text-white bg-[#58b9d0]/80 px-2 py-1 rounded">WALKING</span>
                                                </button>
                                                <button 
                                                    onClick={() => handleRegisterAsServicesItemModal('SITTING')} 
                                                    className="group relative overflow-hidden rounded-xl border-2 border-gray-200 hover:border-[#ff59d8] 
                                                             transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white/50 backdrop-blur-sm w-28 h-28 flex items-center justify-center"
                                                >
                                                    <img src={service_banner_pic} alt="Sitting" className="w-full h-full object-cover rounded-lg" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-[#ff59d8]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                                                    <span className="absolute bottom-1 text-xs font-semibold text-white bg-[#ff59d8]/80 px-2 py-1 rounded">SITTING</span>
                                                </button>
                                            </div>
                                            
                                            {/* Row 3 */}
                                            <div className="flex gap-3 justify-center items-center flex-wrap">
                                                <button 
                                                    onClick={() => handleRegisterAsServicesItemModal('TRANSPORT')} 
                                                    className="group relative overflow-hidden rounded-xl border-2 border-gray-200 hover:border-[#58b9d0] 
                                                             transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white/50 backdrop-blur-sm w-28 h-28 flex items-center justify-center"
                                                >
                                                    <img src={service_banner_pic} alt="Transport" className="w-full h-full object-cover rounded-lg" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-[#58b9d0]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                                                    <span className="absolute bottom-1 text-xs font-semibold text-white bg-[#58b9d0]/80 px-2 py-1 rounded">TRANSPORT</span>
                                                </button>
                                                <button 
                                                    onClick={() => handleRegisterAsServicesItemModal('PARAVET')} 
                                                    className="group relative overflow-hidden rounded-xl border-2 border-gray-200 hover:border-[#ff59d8] 
                                                             transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white/50 backdrop-blur-sm w-28 h-28 flex items-center justify-center"
                                                >
                                                    <img src={service_banner_pic} alt="ParaVet" className="w-full h-full object-cover rounded-lg" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-[#ff59d8]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                                                    <span className="absolute bottom-1 text-xs font-semibold text-white bg-[#ff59d8]/80 px-2 py-1 rounded">PARAVET</span>
                                                </button>
                                                <button 
                                                    onClick={() => handleRegisterAsServicesItemModal('NGO')} 
                                                    className="group relative overflow-hidden rounded-xl border-2 border-gray-200 hover:border-[#58b9d0] 
                                                             transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white/50 backdrop-blur-sm w-28 h-28 flex items-center justify-center"
                                                >
                                                    <img src={service_banner_pic} alt="NGO" className="w-full h-full object-cover rounded-lg" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-[#58b9d0]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                                                    <span className="absolute bottom-1 text-xs font-semibold text-white bg-[#58b9d0]/80 px-2 py-1 rounded">NGO</span>
                                                </button>
                                            </div>
                                            
                                            {/* Row 4 */}
                                            <div className="flex gap-3 justify-center items-center flex-wrap">
                                                <button 
                                                    onClick={() => handleRegisterAsServicesItemModal('BREEDER')} 
                                                    className="group relative overflow-hidden rounded-xl border-2 border-gray-200 hover:border-[#ff59d8] 
                                                             transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white/50 backdrop-blur-sm w-28 h-28 flex items-center justify-center"
                                                >
                                                    <img src={service_banner_pic} alt="Breeder" className="w-full h-full object-cover rounded-lg" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-[#ff59d8]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                                                    <span className="absolute bottom-1 text-xs font-semibold text-white bg-[#ff59d8]/80 px-2 py-1 rounded">BREEDER</span>
                                                </button>
                                                <button 
                                                    onClick={() => handleRegisterAsServicesItemModal('PETMART')} 
                                                    className="group relative overflow-hidden rounded-xl border-2 border-gray-200 hover:border-[#58b9d0] 
                                                             transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white/50 backdrop-blur-sm w-28 h-28 flex items-center justify-center"
                                                >
                                                    <img src={service_banner_pic} alt="PetMart" className="w-full h-full object-cover rounded-lg" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-[#58b9d0]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                                                    <span className="absolute bottom-1 text-xs font-semibold text-white bg-[#58b9d0]/80 px-2 py-1 rounded">PETMART</span>
                                                </button>
                                                <button 
                                                    onClick={() => handleRegisterAsServicesItemModal('DELIVERY_PARTNER')} 
                                                    className="group relative overflow-hidden rounded-xl border-2 border-gray-200 hover:border-[#ff59d8] 
                                                             transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white/50 backdrop-blur-sm w-28 h-28 flex items-center justify-center"
                                                >
                                                    <img src={DeliveryPartner} alt="Delivery Partner" className="w-full h-full object-cover rounded-lg" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-[#ff59d8]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                                                    <span className="absolute bottom-1 text-xs font-semibold text-white bg-[#ff59d8]/80 px-2 py-1 rounded">DELIVERY</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Right Image */}
                                <div className="hidden lg:block lg:w-1/3 relative">
                                    <img src={LoginImage} alt="Login Background" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#f1d9ff]/30" />
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

            <Modal size="5xl" show={openRegisterAsServiceItemModal} onClose={() => setOpenRegisterAsServiceItemModal(false)}>
                <Modal.Header className="border-0 absolute right-10 top-10 bg-white rounded-lg p-0 pop_title">&nbsp;</Modal.Header>
                <Modal.Body>
                    <div className="my-0 lg:my-0 px-0 lg:mx-0 flex justify-center items-center">
                        <div className="w-full my-0 mx-auto">
                            <div className="lg:flex py-8 lg:py-0">
                                <div className="w-full lg:w-6/12 lg:pr-10 lg:pl-4 flex justify-center items-center">
                                    <div className="w-full lg:w-full">
                                        <h1 className="text-center font-medium text-xl lg:text-[25px] leading-[45px] text-black pb-4 lg:pb-6">Register As Veterinary</h1>
                                        <div>
                                            <p className="text-center">Form copy from normal registration</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-6/12 bg-cover hidden lg:block">
                                    <img src={LoginImage} alt="LoginImg" />
                                </div>
                            </div>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
            {/* Add CSS animation styles */}
            <style>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out;
                }
            `}</style>
        </>
    );
};

export default RegisterModals;
