import { Modal } from 'flowbite-react';
import React, { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';
import { IoArrowBackOutline } from '../assets/icons/index.jsx';
import axios from 'axios';
import LocationSelector from '../components/LocationSelector/LocationSelector.jsx';
import { toast } from 'react-toastify';

const BreederModal = ({
    isOpen,
    setIsOpen,
    setIsOpenServiceModal,
    handleSuccess,
    setPreModal,
    setIsLoader,
}) => {
    const [error, setError] = useState([]);
    const [selectedPetTypes, setSelectedPetTypes] = useState({
        dogs: false,
        cats: false,
        birds: false,
        exotic: false,
    });

    const [petInfo, setPetInfo] = useState({
        category: '',
        breed: '',
    });

    // Current date/time and user for logging
    const currentDateTime = '2025-04-26 07:29:19';
    const currentUser = 'apurba2001';

    const selectedPetType = petInfo.category ? petInfo.category.toLowerCase() : '';
    const isManualBreedEntry = selectedPetType === 'bird' || selectedPetType === 'other';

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
        },
    });

    // Watch for changes in pet type selections
    const watchDogBreed = watch('dogBreed');
    const watchCatBreed = watch('catBreed');
    const watchBirdBreed = watch('birdBreed');
    const watchExoticBreed = watch('exoticBreed');

    // Update selectedPetTypes when breed fields change
    useEffect(() => {
        setSelectedPetTypes({
            dogs: !!watchDogBreed && watchDogBreed.length > 0,
            cats: !!watchCatBreed && watchCatBreed.length > 0,
            birds: !!watchBirdBreed && watchBirdBreed.length > 0,
            exotic: !!watchExoticBreed && watchExoticBreed.length > 0,
        });
    }, [watchDogBreed, watchCatBreed, watchBirdBreed, watchExoticBreed]);

    const calculateAge = (dob) => {
        const birthDate = new Date(dob);
        const today = new Date();
        return today.getFullYear() - birthDate.getFullYear();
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
            const locationData = localStorage.getItem('breederLocation');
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

            // Format transport services as comma-separated values
            const transportServicesArray = [];
            if (data.transportService_road) transportServicesArray.push('road');
            if (data.transportService_air) transportServicesArray.push('air');
            if (data.transportService_rail) transportServicesArray.push('rail');

            // Collect breed information
            const breedInfo = {};
            if (selectedPetTypes.dogs) {
                breedInfo.dogBreeds = data.dogBreed;
                breedInfo.breederLicense = data.breederLicense || '';
                breedInfo.kciCertificate = data.kciCertificate === 'yes';
            }

            if (selectedPetTypes.cats) {
                breedInfo.catBreeds = data.catBreed;
            }

            if (selectedPetTypes.birds) {
                breedInfo.birdBreeds = data.birdBreed;
            }

            if (selectedPetTypes.exotic) {
                breedInfo.exoticBreeds = data.exoticBreed;
            }

            // Compile all data for submission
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
                role: ['breeder'],

                // Breeder specific fields
                breedInfo: JSON.stringify(breedInfo),
                noOfPetOwnCertificate: parseInt(data.noOfPetOwnCertificate || 0),
                noOfChampionshipCertificate: parseInt(data.noOfChampionshipCertificate || 0),
                hasBOB: data.hasBOB === 'yes',
                litterRegistration: data.litterRegistration === 'yes',
                transportServices: transportServicesArray.join(','),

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
            localStorage.removeItem('breederLocation');
            reset();
            setSelectedPetTypes({
                dogs: false,
                cats: false,
                birds: false,
                exotic: false,
            });

            const data2 = JSON.parse(response.data.role);
            const uid = data2.uid;

            if (handleSuccess) {
                handleSuccess(
                    `Breeder service provider registered successfully! Your User ID is ${uid}.`
                );
            }
            setIsOpen(false);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Something went wrong. Please try again.');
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
                                        Breeder
                                    </h1>
                                    <div className="overflow-y-auto max-h-[70vh] pr-2">
                                        <form onSubmit={handleSubmit(onSubmit)}>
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
                                                storageKey="breederLocation" // Custom storage key for Breeder
                                            />
                                            {!watch('exactLocationAddress') && (
                                                <p className="text-orange-500 text-sm mb-2">
                                                    ⚠️ Please select your exact location on the map
                                                    before continuing
                                                </p>
                                            )}

                                            {/* Breeder Details Section */}
                                            <h3 className="text-lg font-medium mb-3 mt-6">
                                                Breeder Details
                                            </h3>

                                            <div className="mb-3">
                                                <label
                                                    htmlFor="breederLicense"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Breeder License
                                                </label>
                                                <input
                                                    id="breederLicense"
                                                    type="text"
                                                    placeholder="Enter breeder license number"
                                                    {...register('breederLicense')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                            </div>
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="hasBOB"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    KCI certificate
                                                </label>
                                                <div className="flex gap-4">
                                                    <div className="flex items-center">
                                                        <input
                                                            type="radio"
                                                            id="hasBOB_yes"
                                                            value="yes"
                                                            {...register('hasBOB')}
                                                            className="h-4 w-4"
                                                        />
                                                        <label
                                                            htmlFor="hasBOB_yes"
                                                            className="ml-2 text-sm font-medium text-gray-700"
                                                        >
                                                            Yes
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="radio"
                                                            id="hasBOB_no"
                                                            value="no"
                                                            {...register('hasBOB')}
                                                            className="h-4 w-4"
                                                        />
                                                        <label
                                                            htmlFor="hasBOB_no"
                                                            className="ml-2 text-sm font-medium text-gray-700"
                                                        >
                                                            No
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Certificates and Championships */}
                                            <div className=" mb-3">

                                                    <label
                                                        htmlFor="noOfPetOwnCertificate"
                                                        className="block mb-2 text-sm font-medium text-[#333333]"
                                                    >
                                                        Pet Certificates
                                                    </label>
                                                    <input
                                                        id="noOfPetOwnCertificate"
                                                        type="number"
                                                        placeholder="Number of Certificates"
                                                        {...register('noOfPetOwnCertificate')}
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    />
                                                    {errors.noOfPetOwnCertificate && (
                                                        <p className="text-red-500">
                                                            Valid number is required
                                                        </p>
                                                    )}
                                            </div>
                                            <div className="mb-3">
                                                    <label
                                                        htmlFor="noOfChampionshipCertificate"
                                                        className="block mb-2 text-sm font-medium text-[#333333]"
                                                    >
                                                        Championship Certificate
                                                    </label>
                                                    <input
                                                        id="noOfChampionshipCertificate"
                                                        type="number"
                                                        placeholder="Number of CC"
                                                        {...register('noOfChampionshipCertificate')}
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    />
                                                    {errors.noOfChampionshipCertificate && (
                                                        <p className="text-red-500">
                                                            Valid number is required
                                                        </p>
                                                    )}
                                            </div>

                                            {/* Best of Breed (BOB) */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="hasBOB"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Any Best of Breed (BOB)
                                                </label>
                                                <div className="flex gap-4">
                                                    <div className="flex items-center">
                                                        <input
                                                            type="radio"
                                                            id="hasBOB_yes"
                                                            value="yes"
                                                            {...register('hasBOB')}
                                                            className="h-4 w-4"
                                                        />
                                                        <label
                                                            htmlFor="hasBOB_yes"
                                                            className="ml-2 text-sm font-medium text-gray-700"
                                                        >
                                                            Yes
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="radio"
                                                            id="hasBOB_no"
                                                            value="no"
                                                            {...register('hasBOB')}
                                                            className="h-4 w-4"
                                                        />
                                                        <label
                                                            htmlFor="hasBOB_no"
                                                            className="ml-2 text-sm font-medium text-gray-700"
                                                        >
                                                            No
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Litter Registration */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="litterRegistration"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Litter Registration
                                                </label>
                                                <select
                                                    id="litterRegistration"
                                                    {...register('litterRegistration')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select Option</option>
                                                    <option value="yes">Yes</option>
                                                    <option value="no">No</option>
                                                </select>
                                                {errors.litterRegistration && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Transport Services */}
                                            <div className="mb-4">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Transport Services Available
                                                </label>
                                                <div className="flex flex-col space-y-2">
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="transportService_road"
                                                            {...register('transportService_road')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="transportService_road"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Road Transport
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="transportService_air"
                                                            {...register('transportService_air')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="transportService_air"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Air Transport
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="transportService_rail"
                                                            {...register('transportService_rail')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="transportService_rail"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Rail Transport
                                                        </label>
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

export default BreederModal;
