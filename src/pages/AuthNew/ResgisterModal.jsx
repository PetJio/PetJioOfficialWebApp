import { FcGoogle } from 'react-icons/fc';
import { LoginImg } from '../../assets/images/images';
import { Modal } from 'flowbite-react';
import React, { useState } from 'react';
import LoginModal from './LoginModal';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { registerUser } from '../../reducers/AuthSlice';
import { toast } from 'react-toastify';
import { FaFacebookF } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';
import PetDetailsModal from '../../Modals/PetDetails.jsx';
import { IoArrowBackOutline } from '../../assets/icons/index.jsx';
import axios from 'axios';

const RegisterModal = ({
    openRegistrationModal,
    setOpenRegistrationModal,
    openLoginModal,
    setOpenLoginModal,
    setOpenPetDetailsModal,
    type,
    setPreModalSet,
}) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [error, setError] = useState([]);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        const request = {
            ...data,
            role: type.toLowerCase().replace(/ /g, ''),
        };

        console.log(data, 'DATADATA');

        try {
            const response = await axios.post(
                'https://ufggygtfm4.execute-api.ap-south-1.amazonaws.com/dev/register',
                request,
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );

            console.log('API Response:', response.data);

            // Handle success (optional)
        } catch (error) {
            if (error.response) {
                console.error('API Error:', error.response.data);
            } else {
                console.error('Request Error:', error.message);
            }
        } finally {
            if (type === 'USER') {
                setOpenPetDetailsModal(true);
            } else {
                setOpenRegistrationModal(false);
            }
        }
    };

    const handleLogin = () => {
        setOpenRegistrationModal(false);
        setOpenLoginModal(true);
    };

    const handleBackClick = () => {
        setOpenRegistrationModal(false);
        setPreModalSet(true);
    };

    return (
        <>
            <Modal
                size="5xl"
                show={openRegistrationModal}
                onClose={() => setOpenRegistrationModal(false)}
            >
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
                                            Register
                                        </h1>
                                        <div>
                                            <form onSubmit={handleSubmit(onSubmit)}>
                                                <div className="flex gap-4">
                                                    <div className="mb-4 w-6/12">
                                                        <input
                                                            type="text"
                                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                            placeholder="First Name"
                                                            {...register('first_name', {
                                                                required: 'true',
                                                            })}
                                                        />
                                                        {errors.first_name && (
                                                            <span className="text-red-500">
                                                                First Name is required
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="mb-4 w-6/12">
                                                        <input
                                                            placeholder="Last Name"
                                                            type="text"
                                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                            {...register('last_name', {
                                                                required: true,
                                                            })}
                                                        />
                                                        {errors.last_name && (
                                                            <span className="text-red-500">
                                                                Last Name is required
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="mb-4">
                                                    <input
                                                        type="email"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Email"
                                                        {...register('email', { required: true })}
                                                    />
                                                    {errors.email && (
                                                        <span className="text-red-500">
                                                            Email is required
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="mb-4">
                                                    <input
                                                        type="number"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Phone No"
                                                        {...register('phoneNo', { required: true })}
                                                    />
                                                    {errors.phoneNo && (
                                                        <span className="text-red-500">
                                                            Phone no is required
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="mb-4">
                                                    <select
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        {...register('gender', {
                                                            required: true,
                                                        })}
                                                        defaultValue=""
                                                    >
                                                        <option value="" disabled>
                                                            Select Gender
                                                        </option>
                                                        <option value="male">Male</option>
                                                        <option value="female">Female</option>
                                                        <option value="other">Other</option>
                                                    </select>
                                                    {errors.gender && (
                                                        <span className="text-red-500">
                                                            Gender is required
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="mb-4">
                                                    <input
                                                        type="text"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Street Address"
                                                        {...register('street', { required: true })}
                                                    />
                                                    {errors.street && (
                                                        <span className="text-red-500">
                                                            Street address is required
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="mb-4">
                                                    <input
                                                        type="text"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="City"
                                                        {...register('city', { required: true })}
                                                    />
                                                    {errors.city && (
                                                        <span className="text-red-500">
                                                            City is required
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="mb-4">
                                                    <input
                                                        type="text"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="State"
                                                        {...register('state', { required: true })}
                                                    />
                                                    {errors.state && (
                                                        <span className="text-red-500">
                                                            State is required
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="mb-4">
                                                    <input
                                                        type="text"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Postal Code"
                                                        {...register('postalCode', {
                                                            required: true,
                                                        })}
                                                    />
                                                    {errors.postalCode && (
                                                        <span className="text-red-500">
                                                            Postal code is required
                                                        </span>
                                                    )}
                                                </div>
                                                {type === 'WARRIOR' && (
                                                    <>
                                                        <div className="mb-4">
                                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                                Pet Warrior Services You Undertake
                                                            </label>
                                                            <div className="flex flex-wrap gap-4">
                                                                <div className="flex items-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        {...register(
                                                                            'petWarrior.feeding'
                                                                        )}
                                                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                                                                    />
                                                                    <label className="ml-2 block text-sm text-gray-900">
                                                                        Feeding
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        {...register(
                                                                            'petWarrior.rescue'
                                                                        )}
                                                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                                                                    />
                                                                    <label className="ml-2 block text-sm text-gray-900">
                                                                        Rescue
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        {...register(
                                                                            'petWarrior.sterilization'
                                                                        )}
                                                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                                                                    />
                                                                    <label className="ml-2 block text-sm text-gray-900">
                                                                        Sterilization/Vaccination
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        {...register(
                                                                            'petWarrior.homeCare'
                                                                        )}
                                                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                                                                    />
                                                                    <label className="ml-2 block text-sm text-gray-900">
                                                                        Home Care
                                                                    </label>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="mb-4">
                                                            <select
                                                                {...register('serviceableArea', {
                                                                    required: true,
                                                                })}
                                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                            >
                                                                <option value="">
                                                                    Select Serviceable Area
                                                                </option>
                                                                <option value="3km">3 km</option>
                                                                <option value="5km">5 km</option>
                                                                <option value="10km">10 km</option>
                                                            </select>
                                                            {errors.serviceableArea && (
                                                                <p className="text-red-500">
                                                                    Serviceable Area is required
                                                                </p>
                                                            )}
                                                        </div>
                                                    </>
                                                )}
                                                <button className="text-white bg-[#58b9d0] font-Manrope font-medium mb-2 hover:bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg lg:text-xl w-full px-5 py-2.5 text-center">
                                                    Register
                                                </button>
                                            </form>
                                            {error && (
                                                <>
                                                    {error?.data?.map((err) => {
                                                        return (
                                                            <>
                                                                <div className="text-center mt-5 text-red-600">
                                                                    {err?.message}
                                                                </div>
                                                            </>
                                                        );
                                                    })}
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
        </>
    );
};
export default RegisterModal;
