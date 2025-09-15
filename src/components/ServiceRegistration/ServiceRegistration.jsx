import React, { useState } from 'react';
import { Modal } from 'flowbite-react';
import { 
    users_register, 
    services_register, 
    warrior_register,
    userApp,
    vendorApp,
    DeliveryPartner
} from '../../assets/images/images';
import { SERVICE_TYPES } from '../../constants';

const ServiceRegistration = ({ 
    isOpen, 
    onClose, 
    onSelectRegistrationType,
    onSelectServiceType 
}) => {
    const [selectedType, setSelectedType] = useState(null);

    const registrationTypes = [
        {
            id: 'user',
            title: 'Register as User',
            description: 'Find and book pet services in your area',
            image: users_register,
            icon: userApp,
            benefits: [
                'Book trusted pet services',
                'Track service history',
                'Rate and review providers',
                'Emergency pet care access'
            ]
        },
        {
            id: 'service_provider',
            title: 'Register as Service Provider',
            description: 'Offer your pet care services to pet owners',
            image: services_register,
            icon: vendorApp,
            benefits: [
                'Earn income from your skills',
                'Build your pet care business',
                'Connect with pet owners',
                'Manage your service calendar'
            ]
        },
        {
            id: 'pet_warrior',
            title: 'Register as Pet Warrior',
            description: 'Join our elite network of certified pet care professionals',
            image: warrior_register,
            icon: vendorApp,
            benefits: [
                'Premium service rates',
                'Exclusive training programs',
                'Priority booking system',
                'Professional certification'
            ]
        },
    ];

    const serviceTypes = [
        { id: SERVICE_TYPES.VETERINARY, name: 'Veterinary Services', icon: '🏥' },
        { id: SERVICE_TYPES.GROOMING, name: 'Pet Grooming', icon: '✂️' },
        { id: SERVICE_TYPES.TRAINING, name: 'Pet Training', icon: '🎓' },
        { id: SERVICE_TYPES.BOARDING, name: 'Pet Boarding', icon: '🏠' },
        { id: SERVICE_TYPES.WALKING, name: 'Pet Walking', icon: '🚶' },
        { id: SERVICE_TYPES.SITTING, name: 'Pet Sitting', icon: '👶' },
        { id: SERVICE_TYPES.TRANSPORTATION, name: 'Pet Transportation', icon: '🚗' },
        { id: SERVICE_TYPES.PARAVET, name: 'Para-Veterinary', icon: '🩺' },
        { id: SERVICE_TYPES.PETMART, name: 'Pet Mart', icon: '🛒' },
        { id: SERVICE_TYPES.BREEDER, name: 'Pet Breeder', icon: '🐕‍🦺' },
        { id: SERVICE_TYPES.NGO, name: 'NGO Services', icon: '❤️' },
        { id: SERVICE_TYPES.DELIVERY_PARTNER, name: 'Delivery Partner', icon: '🚚', image: DeliveryPartner },
        { id: SERVICE_TYPES.PET_STORE, name: 'Pet Store', icon: '🏪' },
        { id: SERVICE_TYPES.PET_DIAGNOSTIC, name: 'Pet Diagnostic', icon: '🔬' },
    ];

    const handleTypeSelection = (type) => {
        setSelectedType(type);
        if (type.id === 'user') {
            onSelectRegistrationType('user');
        } else if (type.id === 'pet_warrior') {
            onSelectRegistrationType('pet_warrior');
        } else {
            // Show service type selection for service providers
        }
    };

    const handleServiceSelection = (serviceType) => {
        onSelectServiceType(serviceType.id);
        onClose();
    };

    return (
        <Modal show={isOpen} onClose={onClose} size="6xl">
            <Modal.Header>
                {!selectedType ? 'Choose Registration Type' : 'Select Service Type'}
            </Modal.Header>
            <Modal.Body>
                {!selectedType ? (
                    <div className="registration-types grid grid-cols-1 md:grid-cols-3 gap-6">
                        {registrationTypes.map((type) => (
                            <div 
                                key={type.id}
                                className="registration-card border rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer"
                                onClick={() => handleTypeSelection(type)}
                            >
                                <div className="card-image mb-4">
                                    <img 
                                        src={type.image} 
                                        alt={type.title}
                                        className="w-full h-32 object-cover rounded"
                                    />
                                </div>
                                <div className="card-icon mb-3">
                                    <img 
                                        src={type.icon} 
                                        alt={type.title}
                                        className="w-12 h-12"
                                    />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">{type.title}</h3>
                                <p className="text-gray-600 mb-4">{type.description}</p>
                                <ul className="benefits-list">
                                    {type.benefits.map((benefit, index) => (
                                        <li key={index} className="text-sm text-gray-500 flex items-center mb-1">
                                            <span className="mr-2">✓</span>
                                            {benefit}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                ) : selectedType.id === 'service_provider' ? (
                    <div className="service-types">
                        <div className="mb-4">
                            <button 
                                onClick={() => setSelectedType(null)}
                                className="text-blue-600 hover:text-blue-800"
                            >
                                ← Back to Registration Types
                            </button>
                        </div>
                        <h3 className="text-xl font-semibold mb-4">
                            What services do you want to offer?
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {serviceTypes.map((service) => (
                                <div 
                                    key={service.id}
                                    className="service-card border rounded-lg p-4 hover:bg-gradient-to-r hover:from-[#f1d9ff] hover:to-[#ffe6f7] cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg group"
                                    onClick={() => handleServiceSelection(service)}
                                >
                                    <div className="flex items-center space-x-3">
                                        {service.image ? (
                                            <img 
                                                src={service.image} 
                                                alt={service.name}
                                                className="w-12 h-12 object-cover rounded-lg group-hover:scale-110 transition-transform duration-300"
                                            />
                                        ) : (
                                            <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
                                                {service.icon}
                                            </span>
                                        )}
                                        <div>
                                            <h4 className="font-medium text-gray-800 group-hover:text-[#58b9d0]">
                                                {service.name}
                                            </h4>
                                            {service.id === SERVICE_TYPES.DELIVERY_PARTNER && (
                                                <p className="text-sm text-gray-500 mt-1">
                                                    Deliver pet products & services
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : null}
            </Modal.Body>
        </Modal>
    );
};

export default ServiceRegistration;