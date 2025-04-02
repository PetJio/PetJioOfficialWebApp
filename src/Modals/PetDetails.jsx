
import { Modal } from 'flowbite-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';

const PetDetailsModal = ({ isOpen, setIsOpen }) => {
    const [error, setError] = useState([]);
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {};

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
                                <div className="w-full lg:w-full">
                                    <h1 className="text-center font-medium text-xl lg:text-[30px] leading-[45px] text-black pb-4 lg:pb-12">
                                        Pet Details
                                    </h1>
                                    <div>
                                        <form onSubmit={handleSubmit(onSubmit)}>
                                            <div className="mb-4">
                                                <div className="mb-4">
                                                    <input
                                                        type="text"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Pet Name"
                                                        {...register('pet.name', {
                                                            required: 'Pet Name is required',
                                                        })}
                                                    />
                                                    {errors.pet?.name && (
                                                        <span className="text-red-500">
                                                            {errors.pet.name.message}
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Pet Age */}
                                                <div className="mb-4">
                                                    <input
                                                        type="number"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Pet Age"
                                                        {...register('pet.age', {
                                                            required: 'Pet Age is required',
                                                            min: 0,
                                                        })}
                                                    />
                                                    {errors.pet?.age && (
                                                        <span className="text-red-500">
                                                            {errors.pet.age.message}
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Pet Gender */}
                                                <div className="mb-4">
                                                    <select
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        {...register('pet.gender', {
                                                            required: 'Pet Gender is required',
                                                        })}
                                                    >
                                                        <option value="">Select Gender</option>
                                                        <option value="male">Male</option>
                                                        <option value="female">Female</option>
                                                    </select>
                                                    {errors.pet?.gender && (
                                                        <span className="text-red-500">
                                                            {errors.pet.gender.message}
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Pet Breed */}
                                                <div className="mb-4">
                                                    <input
                                                        type="text"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Breed"
                                                        {...register('pet.breed', {
                                                            required: 'Breed is required',
                                                        })}
                                                    />
                                                    {errors.pet?.breed && (
                                                        <span className="text-red-500">
                                                            {errors.pet.breed.message}
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Present Vet Name */}
                                                <div className="mb-4">
                                                    <input
                                                        type="text"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Present Vet Name"
                                                        {...register('pet.presentVetName', {
                                                            required: 'Vet Name is required',
                                                        })}
                                                    />
                                                    {errors.pet?.presentVetName && (
                                                        <span className="text-red-500">
                                                            {errors.pet.presentVetName.message}
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Present Vet Contact Number */}
                                                <div className="mb-4">
                                                    <input
                                                        type="tel"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Present Vet Contact No"
                                                        {...register('pet.presentVetContactNo', {
                                                            required: 'Vet Contact No is required',
                                                            pattern: {
                                                                value: /^[0-9]{10}$/,
                                                                message:
                                                                    'Enter a valid 10-digit number',
                                                            },
                                                        })}
                                                    />
                                                    {errors.pet?.presentVetContactNo && (
                                                        <span className="text-red-500">
                                                            {errors.pet.presentVetContactNo.message}
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Food Type */}
                                                <div className="mb-4">
                                                    <label className="block text-sm font-medium text-[#888888] mb-1">
                                                        Food Type
                                                    </label>
                                                    <div className="flex gap-4">
                                                        <label className="flex items-center">
                                                            <input
                                                                type="radio"
                                                                value="commercial"
                                                                {...register('pet.foodType', {
                                                                    required:
                                                                        'Food Type is required',
                                                                })}
                                                                className="mr-2"
                                                            />
                                                            Commercial / Packed Food
                                                        </label>
                                                        <label className="flex items-center">
                                                            <input
                                                                type="radio"
                                                                value="cookedMeal"
                                                                {...register('pet.foodType')}
                                                                className="mr-2"
                                                            />
                                                            Home Cooked Food
                                                        </label>
                                                    </div>
                                                    {errors.pet?.foodType && (
                                                        <span className="text-red-500">
                                                            {errors.pet.foodType.message}
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Any Medical Condition */}
                                                <div className="mb-4">
                                                    <label className="block text-sm font-medium text-[#888888] mb-1">
                                                        Any Medical Condition?
                                                    </label>
                                                    <div className="flex gap-4">
                                                        <label className="flex items-center">
                                                            <input
                                                                type="radio"
                                                                value="yes"
                                                                {...register(
                                                                    'pet.hasMedicalCondition',
                                                                    { required: 'Select Yes or No' }
                                                                )}
                                                                className="mr-2"
                                                            />
                                                            Yes
                                                        </label>
                                                        <label className="flex items-center">
                                                            <input
                                                                type="radio"
                                                                value="no"
                                                                {...register(
                                                                    'pet.hasMedicalCondition'
                                                                )}
                                                                className="mr-2"
                                                            />
                                                            No
                                                        </label>
                                                    </div>
                                                    {errors.pet?.hasMedicalCondition && (
                                                        <span className="text-red-500">
                                                            {errors.pet.hasMedicalCondition.message}
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Medical Condition Name (Conditional) */}
                                                {watch('pet.hasMedicalCondition') === 'yes' && (
                                                    <div className="mb-4">
                                                        <input
                                                            type="text"
                                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                            placeholder="Medical Condition Name"
                                                            {...register(
                                                                'pet.medicalConditionName',
                                                                {
                                                                    required:
                                                                        'Medical Condition Name is required',
                                                                }
                                                            )}
                                                        />
                                                        {errors.pet?.medicalConditionName && (
                                                            <span className="text-red-500">
                                                                {
                                                                    errors.pet.medicalConditionName
                                                                        .message
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                )}
                                            </div>

                                            <button className="text-white bg-[#58b9d0] font-Manrope font-medium mb-2 hover:bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg lg:text-xl w-full px-5 py-2.5 text-center">
                                                Submit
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
    );
};
export default PetDetailsModal;
