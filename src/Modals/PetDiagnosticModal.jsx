import { Modal } from 'flowbite-react';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';
import { IoArrowBackOutline } from '../assets/icons/index.jsx';
import axios from 'axios';
import LocationSelector from '../components/LocationSelector/LocationSelector.jsx';
import { toast } from 'react-toastify';

const PetDiagnosticModal = ({
    isOpen,
    setIsOpen,
    handleSuccess,
    setIsLoader,
    setIsOpenServiceModal,
}) => {
    const [error, setError] = useState([]);

    // Current date/time and user for tracking
    const currentDateTime = '2025-04-26 20:59:30';
    const currentUser = 'apurba2001';

    // Single form for all fields
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        trigger,
        reset,
        formState: { errors },
    } = useForm();

    const handleBackClick = () => {
        setIsOpen(false);
        if (setIsOpenServiceModal) {
            setIsOpenServiceModal(true);
        }
    };

    // Handle form submission
    const onSubmit = async (data) => {
        // Check if location is selected
        if (!data.exactLocationAddress) {
            // Trigger validation to show error message
            trigger('exactLocationAddress');
            return; // Stop form submission
        }

        if (setIsLoader) setIsLoader(true);

        try {
            // Get location data from localStorage
            const locationData = localStorage.getItem('diagnosticLocation');
            let lat = 12.213; // Default coordinates
            let lng = 12.3243;

            if (locationData) {
                const parsedData = JSON.parse(locationData);
                lat = parsedData.lat;
                lng = parsedData.lng;
            }

            // Format diagnostic services as comma-separated values
            const diagnosticServices = [];

            // Services from first image
            if (data.service_cytology) diagnosticServices.push('cytology');
            if (data.service_hematology) diagnosticServices.push('hematology');
            if (data.service_mri) diagnosticServices.push('magnetic_resonance_imaging');
            if (data.service_microbiology) diagnosticServices.push('microbiology');
            if (data.service_dogBiopsy) diagnosticServices.push('dog_biopsy_fnac');
            if (data.service_skinScraping) diagnosticServices.push('skin_scraping');
            if (data.service_clinicalChemistry) diagnosticServices.push('clinical_chemistry');
            if (data.service_tonometry) diagnosticServices.push('tonometry');
            if (data.service_diagnosticImaging) diagnosticServices.push('diagnostic_imaging');
            if (data.service_neutrophils) diagnosticServices.push('neutrophils');
            if (data.service_bloodPressureTest) diagnosticServices.push('blood_pressure_test');
            if (data.service_computedTomography) diagnosticServices.push('computed_tomography');
            if (data.service_earCytology) diagnosticServices.push('ear_cytology');

            // Services from second image
            if (data.service_bloodTest) diagnosticServices.push('blood_test');
            if (data.service_stoolTest) diagnosticServices.push('stool_test');
            if (data.service_urinalysis) diagnosticServices.push('urinalysis');
            if (data.service_ultrasound) diagnosticServices.push('ultrasound');
            if (data.service_heartwormTests) diagnosticServices.push('heartworm_tests');
            if (data.service_xray) diagnosticServices.push('xray');
            if (data.service_electrocardiography) diagnosticServices.push('electrocardiography');
            if (data.service_dogUrineTest) diagnosticServices.push('dog_urine_test');
            if (data.service_veterinaryBiopsy) diagnosticServices.push('veterinary_biopsy');
            if (data.service_endoscopy) diagnosticServices.push('endoscopy');
            if (data.service_biopsy) diagnosticServices.push('biopsy');

            // Prepare the request data
            const requestData = {
                businessName: data.businessName,
                contactPersonName: data.contactPersonName,
                experienceInYears: data.yearsOfBusiness,
                email: data.email,
                mobile: data.mobile,
                address: data.address,
                city: data.city,
                state: data.state,
                pincode: data.pincode,
                exactLocation: data.exactLocationAddress,
                lat: lat,
                lng: lng,
                isDoctorAvailable: data.isDoctorAvailable === 'yes',
                diagnosticServices: diagnosticServices.join(','),
                role: ['petDiagnostic'],

                // Add metadata
                createdAt: currentDateTime,
                createdBy: currentUser,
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

            // Clean all data after submission
            localStorage.removeItem('diagnosticLocation');
            reset();

            const data2 = JSON.parse(response.data.role);
            const uid = data2.uid;

            if (handleSuccess) {
                handleSuccess(
                    `Pet Diagnostic/Laboratory service provider registered successfully! Your User ID is ${uid}.`
                );
            }
            setIsOpen(false);
        } catch (error) {
            console.error('API Error:', error);
            toast.error(error.response?.data?.message || 'Something went wrong. Please try again.');
        } finally {
            if (setIsLoader) setIsLoader(false);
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
                                    <h1 className="text-center font-medium text-xl lg:text-[25px] leading-[45px] text-black pb-4 lg:pb-6">
                                        Diagnostic/Laboratory
                                    </h1>
                                    <div className="overflow-y-auto max-h-[70vh] pr-2 pb-4">
                                        <form onSubmit={handleSubmit(onSubmit)}>
                                            <h3 className="text-lg font-medium mb-3">
                                                Business Information
                                            </h3>

                                            <div className="mb-3">
                                                <label
                                                    htmlFor="businessName"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Business Name{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    id="businessName"
                                                    type="text"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter your business name"
                                                    {...register('businessName', {
                                                        required: 'Business Name is required',
                                                    })}
                                                />
                                                {errors.businessName && (
                                                    <span className="text-red-500 text-xs mt-1 block">
                                                        {errors.businessName.message}
                                                    </span>
                                                )}
                                            </div>

                                            <div className="mb-3">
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
                                                    <span className="text-red-500 text-xs mt-1 block">
                                                        {errors.contactPersonName.message}
                                                    </span>
                                                )}
                                            </div>

                                            <div className="mb-3">
                                                <label
                                                    htmlFor="yearsOfBusiness"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Years of Business{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <select
                                                    id="yearsOfBusiness"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    {...register('yearsOfBusiness', {
                                                        required: 'Years of business is required',
                                                    })}
                                                >
                                                    <option value="">
                                                        Select Years of Business
                                                    </option>
                                                    {Array.from({ length: 31 }, (_, i) => (
                                                        <option key={i} value={i}>
                                                            {i} {i === 1 ? 'year' : 'years'}
                                                        </option>
                                                    ))}
                                                </select>
                                                {errors.yearsOfBusiness && (
                                                    <span className="text-red-500 text-xs mt-1 block">
                                                        {errors.yearsOfBusiness.message}
                                                    </span>
                                                )}
                                            </div>

                                            <h3 className="text-lg font-medium mb-3 mt-5">
                                                Contact Information
                                            </h3>

                                            <div className="mb-3">
                                                <label
                                                    htmlFor="email"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Email <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    id="email"
                                                    type="email"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter your email"
                                                    {...register('email', {
                                                        required: 'Email is required',
                                                        pattern: {
                                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                            message:
                                                                'Please enter a valid email address',
                                                        },
                                                    })}
                                                />
                                                {errors.email && (
                                                    <span className="text-red-500 text-xs mt-1 block">
                                                        {errors.email.message}
                                                    </span>
                                                )}
                                            </div>

                                            <div className="mb-3">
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
                                                        className="bg-gray-100 border border-[#dfdfdf] border-r-0 text-gray-700 text-sm rounded-l-lg block px-2 py-3 w-20"
                                                    >
                                                        <option>+91</option>
                                                    </select>
                                                    <input
                                                        id="mobile"
                                                        type="number"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-r-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Enter mobile number"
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
                                                    <span className="text-red-500 text-xs mt-1 block">
                                                        {errors.mobile.message}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Location selector */}
                                            <div className="mb-5">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Exact Location{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <LocationSelector
                                                    setValue={setValue}
                                                    register={register}
                                                    watch={watch}
                                                    errors={errors}
                                                    trigger={trigger}
                                                    locationType="diagnosticLocation"
                                                />
                                                {!watch('exactLocationAddress') && (
                                                    <p className="text-orange-500 text-xs mt-2">
                                                        ⚠️ Please select your exact location on the
                                                        map
                                                    </p>
                                                )}
                                            </div>

                                            <h3 className="text-lg font-medium mb-3 mt-6 border-t pt-6">
                                                Diagnostic Details
                                            </h3>

                                            <div className="mb-4">
                                                <label
                                                    htmlFor="isDoctorAvailable"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Is Doctor Available?
                                                </label>
                                                <div className="flex gap-4">
                                                    <div className="flex items-center">
                                                        <input
                                                            type="radio"
                                                            id="doctor_yes"
                                                            value="yes"
                                                            {...register('isDoctorAvailable')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 focus:ring-2"
                                                            defaultChecked
                                                        />
                                                        <label
                                                            htmlFor="doctor_yes"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Yes
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="radio"
                                                            id="doctor_no"
                                                            value="no"
                                                            {...register('isDoctorAvailable')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="doctor_no"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            No
                                                        </label>
                                                    </div>
                                                </div>
                                                {errors.isDoctorAvailable && (
                                                    <p className="text-red-500 text-xs mt-1">
                                                        Please specify if a doctor is available
                                                    </p>
                                                )}
                                            </div>

                                            {/* Diagnostic Services */}
                                            <div className="mb-4">
                                                <label className="block mb-3 text-sm font-medium text-[#333333]">
                                                    Diagnostic Services Offered
                                                </label>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
                                                    {/* Services from both images */}
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_bloodTest"
                                                            {...register('service_bloodTest')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_bloodTest"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Blood Test
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_stoolTest"
                                                            {...register('service_stoolTest')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_stoolTest"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Stool Test
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_urinalysis"
                                                            {...register('service_urinalysis')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_urinalysis"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Urinalysis
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_ultrasound"
                                                            {...register('service_ultrasound')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_ultrasound"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Ultrasound
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_heartwormTests"
                                                            {...register('service_heartwormTests')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_heartwormTests"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Heartworm Tests
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_xray"
                                                            {...register('service_xray')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_xray"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            X-ray
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_electrocardiography"
                                                            {...register(
                                                                'service_electrocardiography'
                                                            )}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_electrocardiography"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Electrocardiography
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_dogUrineTest"
                                                            {...register('service_dogUrineTest')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_dogUrineTest"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Dog Urine Test
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_endoscopy"
                                                            {...register('service_endoscopy')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_endoscopy"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Endoscopy
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_cytology"
                                                            {...register('service_cytology')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_cytology"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Cytology
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_hematology"
                                                            {...register('service_hematology')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_hematology"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Hematology
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_mri"
                                                            {...register('service_mri')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_mri"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Magnetic Resonance Imaging
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_microbiology"
                                                            {...register('service_microbiology')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_microbiology"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Microbiology
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_biopsy"
                                                            {...register('service_biopsy')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_biopsy"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Biopsy
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_veterinaryBiopsy"
                                                            {...register(
                                                                'service_veterinaryBiopsy'
                                                            )}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_veterinaryBiopsy"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Veterinary Biopsy
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_dogBiopsy"
                                                            {...register('service_dogBiopsy')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_dogBiopsy"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Dog Biopsy/FNAC
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_skinScraping"
                                                            {...register('service_skinScraping')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_skinScraping"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Skin Scraping
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_clinicalChemistry"
                                                            {...register(
                                                                'service_clinicalChemistry'
                                                            )}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_clinicalChemistry"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Clinical Chemistry
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_tonometry"
                                                            {...register('service_tonometry')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_tonometry"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Tonometry
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_diagnosticImaging"
                                                            {...register(
                                                                'service_diagnosticImaging'
                                                            )}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_diagnosticImaging"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Diagnostic Imaging
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_neutrophils"
                                                            {...register('service_neutrophils')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_neutrophils"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Neutrophils
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_bloodPressureTest"
                                                            {...register(
                                                                'service_bloodPressureTest'
                                                            )}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_bloodPressureTest"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Blood Pressure Test
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_computedTomography"
                                                            {...register(
                                                                'service_computedTomography'
                                                            )}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_computedTomography"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Computed Tomography
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_earCytology"
                                                            {...register('service_earCytology')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_earCytology"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Ear Cytology
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="service_other"
                                                            {...register('service_other')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="service_other"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Other
                                                        </label>
                                                    </div>
                                                </div>

                                                <p className="mt-3 text-xs text-gray-500">
                                                    Select all the diagnostic services your facility
                                                    offers
                                                </p>
                                            </div>

                                            {/* Submit button */}
                                            <div className="flex justify-center mt-6 mb-2">
                                                <button
                                                    type="submit"
                                                    className="text-white bg-[#58b9d0] font-medium hover:bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg text-md sm:text-lg px-8 py-2.5 w-full text-center"
                                                >
                                                    Register
                                                </button>
                                            </div>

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
                                        </form>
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

export default PetDiagnosticModal;
