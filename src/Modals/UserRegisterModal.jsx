import { Modal } from 'flowbite-react';
        import React, { useState, useEffect } from 'react';
        import { useForm } from 'react-hook-form';
        import { IoArrowBackOutline } from '../assets/icons/index.jsx';
        import axios from 'axios';
        import { toast } from 'react-toastify';
        import LocationSelector from '../components/LocationSelector/LocationSelector.jsx';
        import { LoginImg } from '../assets/images/images';

        const UserRegistrationForm = ({ isOpen, setIsOpen, handleSuccess, setIsLoader, onBack }) => {
            const [error, setError] = useState([]);
            const [selectedPets, setSelectedPets] = useState({
                cat: false,
                dog: false,
                bird: false,
                exotic: false
            });
            const [allPetsSelected, setAllPetsSelected] = useState(false);

            // Check if all individual pets are selected
            useEffect(() => {
                const allSelected = Object.values(selectedPets).every(value => value === true);
                setAllPetsSelected(allSelected);
            }, [selectedPets]);

            const {
                register,
                handleSubmit,
                watch,
                setValue,
                trigger,
                formState: { errors },
            } = useForm({
                defaultValues: {
                    firstName: '',
                    lastName: '',
                    email: '',
                    mobile: '',
                    roles: [], // Default role
                },
            });

            const handlePetChange = (pet) => {
                setSelectedPets(prev => ({
                    ...prev,
                    [pet]: !prev[pet]
                }));
            };

            const handleAllPetsChange = () => {
                const newValue = !allPetsSelected;
                setAllPetsSelected(newValue);
                setSelectedPets({
                    cat: newValue,
                    dog: newValue,
                    bird: newValue,
                    exotic: newValue
                });
            };

            const onSubmit = async (data) => {
                // Check if location is selected
                if (!data.exactLocationAddress) {
                    trigger('exactLocationAddress');
                    return;
                }

                setIsLoader(true);
                try {
                    // Get location data from localStorage
                    const userLocation = localStorage.getItem('userLocation');
                    const roles = localStorage.getItem('roles');
                    const parcedRole = roles ? JSON.parse(roles) : [];
                    const role = parcedRole.find((role) => role.id === 3);

                    let lat = 28.7041; // Default coordinates for New Delhi
                    let lng = 77.1025;

                    if (userLocation) {
                        try {
                            const parsedLocation = JSON.parse(userLocation);
                            lat = parsedLocation.lat || lat;
                            lng = parsedLocation.lng || lng;
                        } catch (e) {
                            // Use default coordinates if parsing fails
                        }
                    }

                    // Get selected pets as a comma-separated string
                    const selectedPetsString = Object.entries(selectedPets)
                        .filter(([, isSelected]) => isSelected)
                        .map(([pet]) => pet)
                        .join(', ');

                    // Transform fields to match the API expectations
                    const requestData = {
                        lat: lat,
                        lng: lng,
                        address: data.address,
                        pinCode: data.pinCode,
                        email: data.email,
                        mobile: data.mobile,
                        city: data.city,
                        state: data.state,
                        firstName: data.firstName,
                        lastName: data.lastName,
                        roles: role ? [role.value] : [], // Already an array of strings
                        petOwnerServices: {
                            pets: selectedPetsString
                        }
                    };

                    const response = await axios.post(
                        'https://admin.petgeo.in/api/user',
                        requestData,
                        {
                            headers: {
                                'Content-Type': 'application/json',
                            },
                        }
                    );
                    if (response.data.statusCode === 201) {
                        handleSuccess('User successfully registered!');
                        setIsOpen(false);
                    } else {
                        const errorMessage = response.data.error.detail || 'Something went wrong. Please try again.';
                        toast.error(errorMessage);
                        setError([{ message: errorMessage }]);
                    }

                } catch (error) {
                    const errorMessage = error.response?.data?.message || 'Something went wrong. Please try again.';
                    toast.error(errorMessage);
                    setError([{ message: errorMessage }]);
                } finally {
                    setIsLoader(false);
                }
            };

            const handleBackClick = () => {
                onBack && onBack();
                setIsOpen(false);
            };

            return (
                <>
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
                                                    Pet Parent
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
                                                                    required: 'First name is required',
                                                                })}
                                                            />
                                                            {errors.firstName && (
                                                                <span className="text-red-500">
                                                                    {errors.firstName.message}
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
                                                                type="text"
                                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                                placeholder="Enter your last name"
                                                                {...register('lastName', {
                                                                    required: 'Last name is required',
                                                                })}
                                                            />
                                                            {errors.lastName && (
                                                                <span className="text-red-500">
                                                                    {errors.lastName.message}
                                                                </span>
                                                            )}
                                                        </div>

                                                        <div className="mb-3">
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
                                                                {...register('email', {
                                                                    pattern: {
                                                                        value: /^\S+@\S+\.\S+$/,
                                                                        message:
                                                                            'Please enter a valid email',
                                                                    },
                                                                })}
                                                            />
                                                            {errors.email && (
                                                                <span className="text-red-500">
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
                                                            <input
                                                                id="mobile"
                                                                type="text"
                                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                                placeholder="Enter your mobile number"
                                                                {...register('mobile', {
                                                                    required: 'Mobile number is required',
                                                                    pattern: {
                                                                        value: /^(\+\d{1,3})?\d{10,12}$/,
                                                                        message:
                                                                            'Please enter a valid mobile number',
                                                                    },
                                                                })}
                                                            />
                                                            {errors.mobile && (
                                                                <span className="text-red-500">
                                                                    {errors.mobile.message}
                                                                </span>
                                                            )}
                                                        </div>

                                                        {/* Pets Section */}
                                                        {/* Pets Section - Responsive Layout */}
                                                        <h3 className="text-lg font-medium mb-3 mt-6">
                                                            My Pets
                                                        </h3>
                                                        <div className="mb-4 grid grid-cols-2 md:grid-cols-3 gap-3">
                                                            <div className="flex items-center">
                                                                <input
                                                                    id="pet-cat"
                                                                    type="checkbox"
                                                                    checked={selectedPets.cat}
                                                                    onChange={() => handlePetChange('cat')}
                                                                    className="w-4 h-4 text-[#58b9d0] bg-gray-100 border-gray-300 rounded focus:ring-[#58b9d0]"
                                                                />
                                                                <label htmlFor="pet-cat" className="ml-2 text-sm font-medium text-gray-700">
                                                                    Cat
                                                                </label>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <input
                                                                    id="pet-dog"
                                                                    type="checkbox"
                                                                    checked={selectedPets.dog}
                                                                    onChange={() => handlePetChange('dog')}
                                                                    className="w-4 h-4 text-[#58b9d0] bg-gray-100 border-gray-300 rounded focus:ring-[#58b9d0]"
                                                                />
                                                                <label htmlFor="pet-dog" className="ml-2 text-sm font-medium text-gray-700">
                                                                    Dog
                                                                </label>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <input
                                                                    id="pet-bird"
                                                                    type="checkbox"
                                                                    checked={selectedPets.bird}
                                                                    onChange={() => handlePetChange('bird')}
                                                                    className="w-4 h-4 text-[#58b9d0] bg-gray-100 border-gray-300 rounded focus:ring-[#58b9d0]"
                                                                />
                                                                <label htmlFor="pet-bird" className="ml-2 text-sm font-medium text-gray-700">
                                                                    Bird
                                                                </label>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <input
                                                                    id="pet-exotic"
                                                                    type="checkbox"
                                                                    checked={selectedPets.exotic}
                                                                    onChange={() => handlePetChange('exotic')}
                                                                    className="w-4 h-4 text-[#58b9d0] bg-gray-100 border-gray-300 rounded focus:ring-[#58b9d0]"
                                                                />
                                                                <label htmlFor="pet-exotic" className="ml-2 text-sm font-medium text-gray-700">
                                                                    Exotic
                                                                </label>
                                                            </div>
                                                            <div className="flex items-center col-span-2 md:col-span-3 mt-2 pt-2 border-t border-gray-100">
                                                                <input
                                                                    id="pet-all"
                                                                    type="checkbox"
                                                                    checked={allPetsSelected}
                                                                    onChange={handleAllPetsChange}
                                                                    className="w-4 h-4 text-[#58b9d0] bg-gray-100 border-gray-300 rounded focus:ring-[#58b9d0]"
                                                                />
                                                                <label htmlFor="pet-all" className="ml-2 text-sm font-medium text-gray-700">
                                                                    All of the above
                                                                </label>
                                                            </div>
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
                                                            storageKey="userLocation"
                                                        />

                                                        <div className="mt-6">
                                                            {!watch('exactLocationAddress') && (
                                                                <p className="text-orange-500 text-sm mb-2">
                                                                    ⚠️ Please select your exact location on
                                                                    the map before submitting
                                                                </p>
                                                            )}
                                                            <button className="text-white bg-[#58b9d0] font-Manrope font-medium mb-2 hover:bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg lg:text-xl w-full px-5 py-2.5 text-center">
                                                                Register
                                                            </button>
                                                        </div>
                                                    </form>
                                                    {error.length > 0 && (
                                                        <div className="text-center mt-5 text-red-600">
                                                            {error.map((err, index) => (
                                                                <div key={index}>{err?.message}</div>
                                                            ))}
                                                        </div>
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
                </>
            );
        };

        export default UserRegistrationForm;
