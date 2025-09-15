import { Modal } from 'flowbite-react';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';
import { IoArrowBackOutline } from '../assets/icons/index.jsx';
import axios from 'axios';
import LocationSelector from '../components/LocationSelector/LocationSelector.jsx';
import { showRegistrationSuccessToast, showErrorToast } from '../utils/toast.js';

const ParaVetModal = ({ isOpen, setIsOpen, setIsOpenServiceModal, handleSuccess, setIsLoader }) => {
    const [error, setError] = useState([]);
    const [serviceType_chamber, setServiceType_chamber] = useState(false);
    const [hasProfessionalCert, setHasProfessionalCert] = useState(null);

    // Combined form using a single useForm instance
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        trigger,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            dobDay: '',
            dobMonth: '',
            dobYear: '',
            dob: '',
            serviceType_online: true,
            serviceType_home: true,
        },
    });

    const calculateAge = (dob) => {
        const birthDate = new Date(dob);
        const today = new Date();
        return today.getFullYear() - birthDate.getFullYear();
    };

    // Function to validate the age
    const validateAge = (dob) => {
        const birthDate = new Date(dob);
        const today = new Date();

        if (!dob) {
            return null;
        }
        // First check: reject future dates
        if (birthDate > today) {
            return 'Date cannot be in the future';
        }

        // Second check: validate age range
        const age = calculateAge(dob);
        return age <= 100 || 'Age must not exceed 100 years.';
    };

    // Handle form submission
    const onSubmit = async (data) => {
        // Check if location is selected
        if (!data.exactLocationAddress) {
            // Show error and prevent form submission
            trigger('exactLocationAddress');
            return;
        }

        if (setIsLoader) setIsLoader(true);

        try {
            // Get location data from localStorage
            const locationData = localStorage.getItem('paravetLocation');
            let lat = 12.213; // Default coordinates
            let lng = 12.3243;

            if (locationData) {
                const parsedData = JSON.parse(locationData);
                lat = parsedData.lat;
                lng = parsedData.lng;
            }

            // Calculate DOB from day, month, year
            const dobDay = data.dobDay;
            const dobMonth = data.dobMonth;
            const dobYear = data.dobYear;
            const dob = dobDay && dobMonth && dobYear ? `${dobYear}-${dobMonth}-${dobDay}` : '';

            // Format service types as comma-separated values
            const serviceTypeArray = [];
            if (data.serviceType_online) serviceTypeArray.push('online');
            if (data.serviceType_home) serviceTypeArray.push('home');
            if (data.serviceType_chamber) serviceTypeArray.push('chamber');

            // Format skills as comma-separated values
            const skillsArray = [];
            if (data.skill_vaccination) skillsArray.push('vaccination');
            if (data.skill_firstAid) skillsArray.push('firstAid');
            if (data.skill_ai) skillsArray.push('artificialInsemination');
            if (data.skill_operatingAssistance) skillsArray.push('operatingAssistance');
            if (data.skill_postOperative) skillsArray.push('postOperativeService');
            if (data.skill_woundManagement) skillsArray.push('woundTraumaManagement');
            if (data.skill_technician) skillsArray.push('technician');
            if (data.skill_labSample) skillsArray.push('labSampleCollection');

            // Combine all data for submission
            const requestData = {
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                mobile: data.mobile,
                gender: data.gender,
                dob: dob,
                address: data.address,
                city: data.city,
                state: data.state,
                pincode: data.pincode,
                exactLocation: data.exactLocationAddress,
                lat: lat,
                lng: lng,
                role: ['paravet'],
                // Paravet specific fields
                serviceRange: data.serviceRange,
                serviceType: serviceTypeArray.join(','),
                hospitalName: data.hospitalName,
                hospitalAdd: data.hospitalAdd,
                hospitalContact: data.hospitalContact,

                // Chamber info (if applicable)
                chamberName: data.chamberName,
                chamberAdd: data.chamberAdd,
                chamberContact: data.chamberContact,

                // Professional certification
                professionalCertification: data.professionalCertification === 'yes',
                certificationFrom: data.certificationFrom,

                // Skills
                skills: skillsArray.join(','),

                // Experience
                experience: data.experience || '0',
            };

            const response = await axios.post(
                'https://ufggygtfm4.execute-api.ap-south-1.amazonaws.com/dev/register',
                requestData,
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );

            // Clean all data
            localStorage.removeItem('paravetLocation');
            reset();

            const data2 = JSON.parse(response.data.role);
            const uid = data2.uid;

            // Show custom success toast
            showRegistrationSuccessToast('ParaVet service provider', uid);

            if (handleSuccess) {
                handleSuccess(
                    `ParaVet service provider registered successfully! Your User ID is ${uid}.`
                );
            }
            setIsOpen(false);
        } catch (error) {
            showErrorToast(error.response?.data?.message || 'Something went wrong. Please try again.');
        } finally {
            if (setIsLoader) setIsLoader(false);
        }
    };

    const handleBackClick = () => {
        setIsOpen(false);
        if (setIsOpenServiceModal) {
            setIsOpenServiceModal(true);
        }
    };

    return (
        <Modal size="5xl" show={isOpen} onClose={() => setIsOpen(false)}>
            <Modal.Header className="border-0 absolute right-10 top-10 bg-white rounded-lg p-0 pop_title">
                &nbsp;
            </Modal.Header>
            <Modal.Body>
                <div className="my-0 lg:my-0 px-0 lg:mx-0 flex justify-center items-center">
                    <div className="w-full my-0 mx-auto">
                        <div className="lg:flex py-8 lg:py-0">
                            <div className="w-full lg:w-6/12 lg:pr-10 lg:pl-4 flex justify-center items-center">
                                <div className="w-full lg:w-full relative">
                                    <div className="absolute left-0 top-2">
                                        <button
                                            onClick={handleBackClick}
                                            className="text-[#ff59d8] text-2xl bg-white hover:bg-black rounded-full p-1"
                                        >
                                            <IoArrowBackOutline />
                                        </button>
                                    </div>
                                    <h1 className="text-center font-medium text-xl lg:text-[30px] leading-[45px] text-black pb-4 lg:pb-12">
                                        ParaVet
                                    </h1>
                                    <div className="overflow-y-auto max-h-[70vh] pr-2">
                                        <form onSubmit={handleSubmit(onSubmit)}>
                                            {/* Personal Information Section */}
                                            <h3 className="text-lg font-medium mb-3">
                                                Personal Information
                                            </h3>

                                            <div className="mb-3">
                                                <label
                                                    htmlFor="firstName"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    First Name{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    id="firstName"
                                                    type="text"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter your first name"
                                                    {...register('firstName', {
                                                        required: true,
                                                    })}
                                                />
                                                {errors.firstName && (
                                                    <span className="text-red-500">
                                                        First Name is required
                                                    </span>
                                                )}
                                            </div>

                                            <div className="mb-3">
                                                <label
                                                    htmlFor="lastName"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Last Name{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    id="lastName"
                                                    placeholder="Enter your last name"
                                                    type="text"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    {...register('lastName', {
                                                        required: true,
                                                    })}
                                                />
                                                {errors.lastName && (
                                                    <span className="text-red-500">
                                                        Last Name is required
                                                    </span>
                                                )}
                                            </div>

                                            <div className="mb-4">
                                                <label
                                                    htmlFor="email"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Email
                                                </label>
                                                <input
                                                    id="email"
                                                    type="email"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter your email"
                                                    {...register('email')}
                                                />
                                                {errors.email && (
                                                    <span className="text-red-500">
                                                        Email is required
                                                    </span>
                                                )}
                                            </div>

                                            <div className="mb-4">
                                                <label
                                                    htmlFor="mobile"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Mobile Number{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <div className="flex">
                                                    <select
                                                        disabled
                                                        className="bg-gray-100 border border-[#dfdfdf] border-r-0 text-gray-700 text-sm rounded-l-lg block px-3 py-3 w-20"
                                                    >
                                                        <option>+91</option>
                                                    </select>
                                                    <input
                                                        id="mobile"
                                                        type="number"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-r-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Enter your mobile number"
                                                        {...register('mobile', {
                                                            required: 'Mobile number is required',
                                                            pattern: {
                                                                value: /^\d{10}$/,
                                                                message:
                                                                    'Please enter a valid 10-digit mobile number',
                                                            },
                                                        })}
                                                    />
                                                </div>
                                                {errors.mobile && (
                                                    <span className="text-red-500">
                                                        {errors.mobile.message}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Location Details Section */}
                                            <h3 className="text-lg font-medium mb-3 mt-6">
                                                Location Details
                                            </h3>

                                            {/* Location Selector Component */}
                                            <LocationSelector
                                                setValue={setValue}
                                                register={register}
                                                watch={watch}
                                                errors={errors}
                                                trigger={trigger}
                                                storageKey="paravetLocation" // Custom storage key for ParaVet
                                            />
                                            {!watch('exactLocationAddress') && (
                                                <p className="text-orange-500 text-sm mb-2">
                                                    ⚠️ Please select your exact location on the map
                                                    before continuing
                                                </p>
                                            )}

                                            {/* Professional Details Section */}
                                            <h3 className="text-lg font-medium mb-3 mt-6">
                                                Professional Details
                                            </h3>

                                            {/* Service Range */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="serviceRange"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Service Range
                                                </label>
                                                <select
                                                    id="serviceRange"
                                                    {...register('serviceRange')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    defaultValue="10 km"
                                                >
                                                    <option value="3 km">3 km</option>
                                                    <option value="5 km">5 km</option>
                                                    <option value="10 km">10 km</option>
                                                    <option value="10 km or above">
                                                        10 km or above
                                                    </option>
                                                </select>
                                                {errors.serviceRange && (
                                                    <p className="text-red-500">
                                                        Service range is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Service Type */}
                                            <div className="mb-4">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Service Type
                                                </label>
                                                <div className="flex flex-col space-y-2">
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="serviceType_day"
                                                            {...register('serviceType_day')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                            defaultChecked={true}
                                                        />
                                                        <label
                                                            htmlFor="serviceType_day"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Day Service
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="serviceType_night"
                                                            {...register('serviceType_night')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="serviceType_night"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Night Service
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="serviceType_both"
                                                            {...register('serviceType_both')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="serviceType_both"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Both (24/7 Service)
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Hospital Information */}
                                            <div className="mb-4">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Hospital Information (if applicable)
                                                </label>
                                                <input
                                                    type="text"
                                                    placeholder="Hospital Name"
                                                    {...register('hospitalName')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3 mb-2"
                                                />

                                                <input
                                                    type="text"
                                                    placeholder="Hospital Address"
                                                    {...register('hospitalAdd')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3 mb-2"
                                                />

                                                <input
                                                    type="text"
                                                    placeholder="Hospital Contact Number"
                                                    {...register('hospitalContact')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                            </div>

                                            {/* Chamber Information - Only show if chamber visit is selected */}
                                            {serviceType_chamber && (
                                                <div className="mb-4">
                                                    <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                        Chamber Information
                                                    </label>
                                                    <input
                                                        type="text"
                                                        placeholder="Chamber Name"
                                                        {...register('chamberName')}
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3 mb-2"
                                                    />
                                                    <input
                                                        type="text"
                                                        placeholder="Chamber Address"
                                                        {...register('chamberAdd')}
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3 mb-2"
                                                    />
                                                    <input
                                                        type="text"
                                                        placeholder="Chamber Contact Number"
                                                        {...register('chamberContact')}
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    />
                                                </div>
                                            )}

                                            {/* Professional Certification (replacing Qualification) */}
                                            <div className="mb-4">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Professional Certification
                                                </label>
                                                <div className="flex gap-4 mb-2">
                                                    <div className="flex items-center">
                                                        <input
                                                            type="radio"
                                                            id="cert_yes"
                                                            value="yes"
                                                            {...register(
                                                                'professionalCertification'
                                                            )}
                                                            className="h-4 w-4"
                                                            onChange={() =>
                                                                setHasProfessionalCert('yes')
                                                            }
                                                        />
                                                        <label
                                                            htmlFor="cert_yes"
                                                            className="ml-2 text-sm font-medium text-gray-700"
                                                        >
                                                            Yes
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="radio"
                                                            id="cert_no"
                                                            value="no"
                                                            {...register(
                                                                'professionalCertification'
                                                            )}
                                                            className="h-4 w-4"
                                                            onChange={() =>
                                                                setHasProfessionalCert('no')
                                                            }
                                                        />
                                                        <label
                                                            htmlFor="cert_no"
                                                            className="ml-2 text-sm font-medium text-gray-700"
                                                        >
                                                            No
                                                        </label>
                                                    </div>
                                                </div>

                                                {hasProfessionalCert === 'yes' && (
                                                    <input
                                                        type="text"
                                                        placeholder="Certification from where"
                                                        {...register('certificationFrom')}
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    />
                                                )}
                                            </div>

                                            {/* Skills */}
                                            <div className="mb-4">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Skills
                                                </label>
                                                <div className="grid grid-cols-2 gap-2">
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="skill_vaccination"
                                                            {...register('skill_vaccination')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="skill_vaccination"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Vaccination
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="skill_firstAid"
                                                            {...register('skill_firstAid')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="skill_firstAid"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            First Aid
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="skill_ai"
                                                            {...register('skill_ai')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="skill_ai"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Artificial Insemination
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="skill_operatingAssistance"
                                                            {...register(
                                                                'skill_operatingAssistance'
                                                            )}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="skill_operatingAssistance"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Operating Assistance
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="skill_postOperative"
                                                            {...register('skill_postOperative')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="skill_postOperative"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Post Operative Service
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="skill_woundManagement"
                                                            {...register('skill_woundManagement')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="skill_woundManagement"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Wound & Trauma Management
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="skill_technician"
                                                            {...register('skill_technician')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="skill_technician"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Technician
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="skill_labSample"
                                                            {...register('skill_labSample')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="skill_labSample"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Lab Sample Collection
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Experience */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="experience"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Experience (Years)
                                                </label>
                                                <input
                                                    id="experience"
                                                    type="number"
                                                    placeholder="Years of experience"
                                                    {...register('experience')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                            </div>

                                            <div className="mt-6">
                                                <button
                                                    type="submit"
                                                    className="text-white bg-[#58b9d0] font-Manrope font-medium mb-2 hover:bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg lg:text-xl w-full px-5 py-2.5 text-center"
                                                >
                                                    Register
                                                </button>
                                            </div>
                                        </form>

                                        {error && (
                                            <>
                                                {error?.data?.map((err, index) => (
                                                    <div
                                                        className="text-center mt-5 text-red-600"
                                                        key={index}
                                                    >
                                                        {err?.message}
                                                    </div>
                                                ))}
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="w-6/12 bg-cover hidden lg:block">
                                <img src={LoginImg} alt="LoginImg" />
                            </div>
                        </div>
                    </div>
                </div>
            </Modal.Body>
        </Modal>
    );
};

export default ParaVetModal;
