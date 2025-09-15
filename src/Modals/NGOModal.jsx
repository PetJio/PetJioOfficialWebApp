import { Modal } from 'flowbite-react';
import React, { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';
import { IoArrowBackOutline } from '../assets/icons/index.jsx';
import axios from 'axios';
import LocationSelector from '../components/LocationSelector/LocationSelector.jsx';
import { showRegistrationSuccessToast, showErrorToast } from '../utils/toast.js';

const NGOModal = ({ isOpen, setIsOpen, setIsOpenServiceModal, handleSuccess, setIsLoader }) => {
    const [error, setError] = useState([]);
    const fileInputRef = useRef(null);

    // Combined form using a single useForm instance
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        trigger,
        reset,
        formState: { errors },
    } = useForm();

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
            const locationData = localStorage.getItem('ngoLocation');
            let lat = 12.213; // Default coordinates
            let lng = 12.3243;

            if (locationData) {
                const parsedData = JSON.parse(locationData);
                lat = parsedData.lat;
                lng = parsedData.lng;
            }

            // Format work areas as comma-separated values
            const workAreas = [];
            if (data.workArea_animalShelter) workAreas.push('Animal Shelter');
            if (data.workArea_animalRescue) workAreas.push('Animal Rescue');
            if (data.workArea_animalWelfare) workAreas.push('Animal Welfare');
            if (data.workArea_wildlifeConservation) workAreas.push('Wildlife Conservation');
            if (data.workArea_streetDogService) workAreas.push('Street Dog Service');
            if (data.workArea_other) workAreas.push('Other');

            // Format registration types as comma-separated values
            const registrationTypes = [];
            if (data.regType_trustRegistration) registrationTypes.push('Trust Registration');
            if (data.regType_societyRegistration) registrationTypes.push('Society Registration');
            if (data.regType_section8Company) registrationTypes.push('Section-8 Company');
            if (data.regType_12A80G) registrationTypes.push('12A & 80G Registration');
            if (data.regType_ngoDarpan) registrationTypes.push('NGO DARPAN');
            if (data.regType_csr1Certificate) registrationTypes.push('CSR-1 Certificate');
            if (data.regType_audit) registrationTypes.push('Audit');
            if (data.regType_annualReturn) registrationTypes.push('Annual Return');

            // Handle file upload if needed
            let eAnudaanCertificate = '';
            if (fileInputRef.current?.files.length > 0) {
                // In a real implementation, you would upload the file to a server
                // and get back a URL or reference. For now, we'll just note that a file was selected.
                eAnudaanCertificate = fileInputRef.current.files[0].name;
            }

            // Combine all NGO data
            const requestData = {
                ngoName: data.ngoName,
                ngoRegistrationNumber: data.ngoRegistrationNumber,
                ngoPAN: data.ngoPAN,
                hasFCRA: data.hasFCRA === 'true',
                has12A80G: data.has12A80G === 'true', // Updated from has12AKG to has12A80G
                ngoDarpanRegistrationNumber: data.ngoDarpanRegistrationNumber,
                address: data.address,
                city: data.city,
                state: data.state,
                pincode: data.pincode,
                exactLocation: data.exactLocationAddress,
                lat: lat,
                lng: lng,
                contactPersonName: data.contactPersonName,
                contactPersonMobile: data.mobile,
                contactPersonEmail: data.contactPersonEmail,
                role: ['ngo'],

                // NGO specific fields
                workAreas: workAreas.join(','),
                registrationTypes: registrationTypes.join(','), // Changed from services to registrationTypes
                presentCapacity: parseInt(data.presentCapacity || 0),
                maxCapacity: parseInt(data.maxCapacity || 0),
                ambulance: data.ambulance === 'yes',
                activeForFundRaising: data.activeForFundRaising === 'yes',
                allowPhysicalAdoption: data.allowPhysicalAdoption === 'yes',
                allowVirtualAdoption: data.allowVirtualAdoption === 'yes',
                openForDistressSupport: data.openForDistressSupport === 'yes',
                eAnudaanCertificate: eAnudaanCertificate,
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
            localStorage.removeItem('ngoLocation');
            reset();

            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }

            const data2 = JSON.parse(response.data.role);
            const uid = data2.uid;

            // Show custom success toast
            showRegistrationSuccessToast('NGO', uid);

            if (handleSuccess) {
                handleSuccess(`NGO registered successfully! Your Organization ID is ${uid}.`);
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
                                        NGO Connect
                                    </h1>
                                    <div className="overflow-y-auto max-h-[70vh] pr-2">
                                        <form onSubmit={handleSubmit(onSubmit)}>
                                            {/* NGO Information Section */}
                                            <h3 className="text-lg font-medium mb-3">
                                                NGO Information
                                            </h3>

                                            {/* NGO Name */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="ngoName"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    NGO Name <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    id="ngoName"
                                                    type="text"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter NGO name"
                                                    {...register('ngoName', {
                                                        required: 'NGO name is required',
                                                    })}
                                                />
                                                {errors.ngoName && (
                                                    <span className="text-red-500">
                                                        {errors.ngoName.message}
                                                    </span>
                                                )}
                                            </div>

                                            {/* NGO Registration Number */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="ngoRegistrationNumber"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    NGO Registration Number{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    id="ngoRegistrationNumber"
                                                    type="text"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter registration number"
                                                    {...register('ngoRegistrationNumber', {
                                                        required: 'Registration number is required',
                                                    })}
                                                />
                                                {errors.ngoRegistrationNumber && (
                                                    <span className="text-red-500">
                                                        {errors.ngoRegistrationNumber.message}
                                                    </span>
                                                )}
                                            </div>

                                            {/* NGO PAN */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="ngoPAN"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    NGO PAN
                                                </label>
                                                <input
                                                    id="ngoPAN"
                                                    type="text"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter PAN"
                                                    {...register('ngoPAN')}
                                                />
                                            </div>

                                            {/* FCRA Registration */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="hasFCRA"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    FCRA Registration
                                                </label>
                                                <select
                                                    id="hasFCRA"
                                                    {...register('hasFCRA')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="false">No</option>
                                                    <option value="true">Yes</option>
                                                </select>
                                            </div>

                                            {/* 12A and 80G Registration */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="has12A80G"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    12A and 80G Registration
                                                </label>
                                                <select
                                                    id="has12A80G"
                                                    {...register('has12A80G')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="false">No</option>
                                                    <option value="true">Yes</option>
                                                </select>
                                            </div>

                                            {/* NGO DARPAN Registration Number */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="ngoDarpanRegistrationNumber"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    NGO DARPAN Registration Number
                                                </label>
                                                <input
                                                    id="ngoDarpanRegistrationNumber"
                                                    type="text"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter DARPAN registration number"
                                                    {...register('ngoDarpanRegistrationNumber')}
                                                />
                                            </div>

                                            {/* Contact Person Details */}
                                            <h3 className="text-lg font-medium mb-3 mt-6">
                                                Contact Person Details
                                            </h3>

                                            <div className="mb-4">
                                                <label
                                                    htmlFor="contactPersonName"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Contact Person Name{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    id="contactPersonName"
                                                    type="text"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter contact person name"
                                                    {...register('contactPersonName', {
                                                        required: 'Contact person name is required',
                                                    })}
                                                />
                                                {errors.contactPersonName && (
                                                    <span className="text-red-500">
                                                        {errors.contactPersonName.message}
                                                    </span>
                                                )}
                                            </div>

                                            <div className="mb-4">
                                                <label
                                                    htmlFor="mobile"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Contact Person Mobile{' '}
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
                                                            required:
                                                                'Contact person mobile is required',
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

                                            <div className="mb-4">
                                                <label
                                                    htmlFor="contactPersonEmail"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Contact Person Email
                                                </label>
                                                <input
                                                    id="contactPersonEmail"
                                                    type="email"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter contact person email"
                                                    {...register('contactPersonEmail')}
                                                />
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
                                                storageKey="ngoLocation" // Custom storage key for NGO
                                            />
                                            {!watch('exactLocationAddress') && (
                                                <p className="text-orange-500 text-sm mb-2">
                                                    ⚠️ Please select your exact location on the map
                                                    before continuing
                                                </p>
                                            )}

                                            {/* NGO Details Section */}
                                            <h3 className="text-lg font-medium mb-3 mt-6">
                                                NGO Details
                                            </h3>

                                            {/* Work Area - as checkboxes */}
                                            <div className="mb-4">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Work Areas
                                                </label>
                                                <div className="grid grid-cols-2 gap-2">
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="workArea_animalShelter"
                                                            {...register('workArea_animalShelter')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="workArea_animalShelter"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Animal Shelter
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="workArea_animalRescue"
                                                            {...register('workArea_animalRescue')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="workArea_animalRescue"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Animal Rescue
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="workArea_animalWelfare"
                                                            {...register('workArea_animalWelfare')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="workArea_animalWelfare"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Animal Welfare
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="workArea_wildlifeConservation"
                                                            {...register(
                                                                'workArea_wildlifeConservation'
                                                            )}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="workArea_wildlifeConservation"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Wildlife Conservation
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="workArea_streetDogService"
                                                            {...register(
                                                                'workArea_streetDogService'
                                                            )}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="workArea_streetDogService"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Street Dog Service
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="workArea_other"
                                                            {...register('workArea_other')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="workArea_other"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Other
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Registration Type - replacing Services Provided */}
                                            <div className="mb-4">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Registration Type
                                                </label>
                                                <div className="grid grid-cols-2 gap-2">
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="regType_trustRegistration"
                                                            {...register(
                                                                'regType_trustRegistration'
                                                            )}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="regType_trustRegistration"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Trust Registration
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="regType_societyRegistration"
                                                            {...register(
                                                                'regType_societyRegistration'
                                                            )}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="regType_societyRegistration"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Society Registration
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="regType_section8Company"
                                                            {...register('regType_section8Company')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="regType_section8Company"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Section-8 Company
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="regType_12A80G"
                                                            {...register('regType_12A80G')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="regType_12A80G"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            12A & 80G Registration
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="regType_ngoDarpan"
                                                            {...register('regType_ngoDarpan')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="regType_ngoDarpan"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            NGO DARPAN
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="regType_csr1Certificate"
                                                            {...register('regType_csr1Certificate')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="regType_csr1Certificate"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            CSR-1 Certificate
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="regType_audit"
                                                            {...register('regType_audit')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="regType_audit"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Audit
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="regType_annualReturn"
                                                            {...register('regType_annualReturn')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="regType_annualReturn"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Annual Return
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="mb-6 bg-gray-50 rounded-lg p-4 border border-gray-200">
                                                <label
                                                    htmlFor="eAnudaanCertificate"
                                                    className="block mb-2 text-base font-medium text-[#333333]"
                                                >
                                                    e-Anudaan Certificate Upload
                                                </label>

                                                <div className="flex items-center justify-center w-full">
                                                    <label
                                                        htmlFor="eAnudaanCertificate"
                                                        className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-white border-gray-300 hover:border-[#58b9d0] hover:bg-gray-50"
                                                    >
                                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                            <svg
                                                                className="w-10 h-10 mb-3 text-gray-400"
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                fill="none"
                                                                viewBox="0 0 24 24"
                                                                stroke="currentColor"
                                                            >
                                                                <path
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                    strokeWidth="2"
                                                                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                                                                />
                                                            </svg>
                                                            <p className="mb-2 text-sm text-gray-500">
                                                                <span className="font-semibold">
                                                                    Click to upload
                                                                </span>{' '}
                                                                or drag and drop
                                                            </p>
                                                            <p className="text-xs text-gray-500">
                                                                PDF, JPG, JPEG or PNG (Max. 5MB)
                                                            </p>
                                                        </div>
                                                        <input
                                                            id="eAnudaanCertificate"
                                                            type="file"
                                                            className="hidden"
                                                            ref={fileInputRef}
                                                            accept=".pdf,.jpg,.jpeg,.png"
                                                        />
                                                    </label>
                                                </div>

                                                <div className="mt-3">
                                                    <div className="text-xs text-gray-600 mt-2 flex items-center">
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            className="h-4 w-4 mr-1"
                                                            fill="none"
                                                            viewBox="0 0 24 24"
                                                            stroke="currentColor"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth="2"
                                                                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                                            />
                                                        </svg>
                                                        Upload your e-Anudaan certificate for
                                                        verification. This helps expedite your
                                                        registration process.
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Capacity */}
                                            <div className="flex gap-4 mb-4">
                                                <div className="w-1/2">
                                                    <label
                                                        htmlFor="presentCapacity"
                                                        className="block mb-2 text-sm font-medium text-[#333333]"
                                                    >
                                                        Present Capacity
                                                    </label>
                                                    <input
                                                        id="presentCapacity"
                                                        type="number"
                                                        placeholder="Present Capacity"
                                                        {...register('presentCapacity')}
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        defaultValue={30}
                                                    />
                                                </div>
                                                <div className="w-1/2">
                                                    <label
                                                        htmlFor="maxCapacity"
                                                        className="block mb-2 text-sm font-medium text-[#333333]"
                                                    >
                                                        Maximum Capacity
                                                    </label>
                                                    <input
                                                        id="maxCapacity"
                                                        type="number"
                                                        placeholder="Maximum Capacity"
                                                        {...register('maxCapacity')}
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        defaultValue={100}
                                                    />
                                                </div>
                                            </div>

                                            {/* Additional Services */}
                                            <div className="mb-6">
                                                <label className="block mb-3 text-base font-medium text-[#333333]">
                                                    Additional Services
                                                </label>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                                                        <div className="flex items-center justify-between">
                                                            <span className="text-sm font-medium text-gray-700">
                                                                Ambulance Service
                                                            </span>
                                                            <select
                                                                {...register('ambulance')}
                                                                className="bg-white border border-[#dfdfdf] text-[#444] text-sm rounded-lg focus:ring-[#58b9d0] focus:border-[#58b9d0] py-2 px-3 w-24"
                                                                defaultValue="yes"
                                                            >
                                                                <option value="yes">Yes</option>
                                                                <option value="no">No</option>
                                                            </select>
                                                        </div>
                                                        <p className="text-xs text-gray-500 mt-2">
                                                            Provide emergency transportation for
                                                            animals in need
                                                        </p>
                                                    </div>

                                                    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                                                        <div className="flex items-center justify-between">
                                                            <span className="text-sm font-medium text-gray-700">
                                                                Fundraising
                                                            </span>
                                                            <select
                                                                {...register(
                                                                    'activeForFundRaising'
                                                                )}
                                                                className="bg-white border border-[#dfdfdf] text-[#444] text-sm rounded-lg focus:ring-[#58b9d0] focus:border-[#58b9d0] py-2 px-3 w-24"
                                                                defaultValue="yes"
                                                            >
                                                                <option value="yes">Yes</option>
                                                                <option value="no">No</option>
                                                            </select>
                                                        </div>
                                                        <p className="text-xs text-gray-500 mt-2">
                                                            Active campaigns for collecting
                                                            donations and support
                                                        </p>
                                                    </div>

                                                    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                                                        <div className="flex items-center justify-between">
                                                            <span className="text-sm font-medium text-gray-700">
                                                                Physical Adoption
                                                            </span>
                                                            <select
                                                                {...register(
                                                                    'allowPhysicalAdoption'
                                                                )}
                                                                className="bg-white border border-[#dfdfdf] text-[#444] text-sm rounded-lg focus:ring-[#58b9d0] focus:border-[#58b9d0] py-2 px-3 w-24"
                                                                defaultValue="yes"
                                                            >
                                                                <option value="yes">Yes</option>
                                                                <option value="no">No</option>
                                                            </select>
                                                        </div>
                                                        <p className="text-xs text-gray-500 mt-2">
                                                            Allow adopters to physically take
                                                            animals home
                                                        </p>
                                                    </div>

                                                    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                                                        <div className="flex items-center justify-between">
                                                            <span className="text-sm font-medium text-gray-700">
                                                                Virtual Adoption
                                                            </span>
                                                            <select
                                                                {...register(
                                                                    'allowVirtualAdoption'
                                                                )}
                                                                className="bg-white border border-[#dfdfdf] text-[#444] text-sm rounded-lg focus:ring-[#58b9d0] focus:border-[#58b9d0] py-2 px-3 w-24"
                                                                defaultValue="no"
                                                            >
                                                                <option value="yes">Yes</option>
                                                                <option value="no">No</option>
                                                            </select>
                                                        </div>
                                                        <p className="text-xs text-gray-500 mt-2">
                                                            Sponsor animals remotely while they stay
                                                            in your care
                                                        </p>
                                                    </div>

                                                    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                                                        <div className="flex items-center justify-between">
                                                            <span className="text-sm font-medium text-gray-700">
                                                                Distress Support
                                                            </span>
                                                            <select
                                                                {...register(
                                                                    'openForDistressSupport'
                                                                )}
                                                                className="bg-white border border-[#dfdfdf] text-[#444] text-sm rounded-lg focus:ring-[#58b9d0] focus:border-[#58b9d0] py-2 px-3 w-24"
                                                                defaultValue="yes"
                                                            >
                                                                <option value="yes">Yes</option>
                                                                <option value="no">No</option>
                                                            </select>
                                                        </div>
                                                        <p className="text-xs text-gray-500 mt-2">
                                                            Provide emergency care and support for
                                                            animals in crisis
                                                        </p>
                                                    </div>
                                                </div>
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

export default NGOModal;
