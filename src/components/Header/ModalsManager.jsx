import React from 'react';
import PetDetailsModal from '../../Modals/PetDetails.jsx';
import GroomingModal from '../../Modals/GroomingModal.jsx';
import VeterinaryModal from '../../Modals/VeterinaryModal.jsx';
import TrainingModal from '../../Modals/TrainingModal.jsx';
import BoardingModal from '../../Modals/BoardingModal.jsx';
import TransportModal from '../../Modals/TransportModal.jsx';
import ParaVetModal from '../../Modals/ParaVetModal.jsx';
import BreederModal from '../../Modals/BreederModal.jsx';
import NGOModal from '../../Modals/NGOModal.jsx';
// PetMart intentionally left out (was commented in original)

const ModalsManager = ({
    openPetDetailsModal,
    setOpenPetDetailsModal,
    serviceType,
    setServiceType,
    openRegistrationModal,
}) => {
    return (
        <>
            {/* <PetDetailsModal isOpen={openPetDetailsModal} setIsOpen={setOpenPetDetailsModal} /> */}

            <GroomingModal isOpen={serviceType === 'GROOMING' && !openRegistrationModal} setIsOpen={setServiceType} />
            <VeterinaryModal isOpen={serviceType === 'VET' && !openRegistrationModal} setIsOpen={setServiceType} />
            <TrainingModal isOpen={serviceType === 'TRAINING' && !openRegistrationModal} setIsOpen={setServiceType} />
            <BoardingModal isOpen={serviceType === 'BOARDING' && !openRegistrationModal} setIsOpen={setServiceType} />
            <TransportModal isOpen={serviceType === 'TRANSPORT' && !openRegistrationModal} setIsOpen={setServiceType} />
            <ParaVetModal isOpen={serviceType === 'PARAVET' && !openRegistrationModal} setIsOpen={setServiceType} />
            <BreederModal isOpen={serviceType === 'BREEDER' && !openRegistrationModal} setIsOpen={setServiceType} />
            <NGOModal isOpen={serviceType === 'NGO' && !openRegistrationModal} setIsOpen={setServiceType} />
        </>
    );
};

export default ModalsManager;
