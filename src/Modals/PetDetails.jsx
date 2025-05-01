import { Modal } from 'flowbite-react';
import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';
const petBreedData = {
    Dog: [
        'Labrador Retriever',
        'German Shepherd',
        'Golden Retriever',
        'Poodle',
        'Bulldog',
        'Beagle',
    ],
    Cat: ['Persian', 'Siamese', 'Maine Coon', 'Ragdoll', 'Bengal', 'Sphynx'],
    Bird: ['Parakeet', 'Cockatiel', 'African Grey', 'Canary', 'Macaw', 'Budgerigar'],
    Rabbit: ['Holland Lop', 'Mini Rex', 'Netherland Dwarf', 'Lionhead'],
    Fish: ['Goldfish', 'Betta', 'Guppy', 'Angelfish'],
};

const PetDetailsModal = ({ isOpen, setIsOpen }) => {
    const [step, setStep] = useState(0);
    const [numPets, setNumPets] = useState(1);
    const {
        register,
        handleSubmit,
        watch,
        control,
        formState: { errors },
    } = useForm({
        defaultValues: {
            pets: [],
        },
    });

    const { fields, append } = useFieldArray({
        control,
        name: 'pets',
    });

    const handleNumPetsSubmit = (e) => {
        e.preventDefault();
        if (numPets > 0) {
            const petArray = Array.from({ length: numPets }, () => ({
                name: '',
                age: '',
                gender: '',
                breed: '',
                presentVetName: '',
                presentVetContactNo: '',
                foodType: '',
                hasMedicalCondition: '',
                medicalConditionName: '',
            }));
            petArray.forEach((pet) => append(pet));
            setStep(1);
        }
    };

    const onSubmit = (data) => {
        console.log('Final Submitted Data:', data);
        setIsOpen(false); // Close modal
    };

    const currentPet = watch(`pets.${step - 1}`) || {};

    return (
        <Modal size="5xl" show={isOpen} onClose={() => setIsOpen(false)}>
            <Modal.Header className="border-0 absolute right-10 top-10 bg-white rounded-lg p-0 pop_title">
                &nbsp;
            </Modal.Header>
            <Modal.Body>
                <div className="flex justify-center items-center">
                    <div className="w-full">
                        <div className="lg:flex py-8">
                            <div className="w-full lg:w-6/12 px-4">
                                <h1 className="text-center font-medium text-xl lg:text-[30px] leading-[45px] text-black pb-4 lg:pb-12">
                                    {step === 0
                                        ? 'How many pets do you have?'
                                        : `Pet ${step} Details`}
                                </h1>

                                {step === 0 ? (
                                    <form onSubmit={handleNumPetsSubmit}>
                                        <input
                                            type="number"
                                            min="1"
                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3 mb-4"
                                            placeholder="Enter number of pets"
                                            value={numPets}
                                            onChange={(e) => setNumPets(Number(e.target.value))}
                                        />
                                        <button
                                            type="submit"
                                            className="text-white bg-[#58b9d0] font-medium w-full px-5 py-2.5 rounded-lg text-xl"
                                        >
                                            Next
                                        </button>
                                    </form>
                                ) : (
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        {/* Pet Name */}
                                        <input
                                            type="text"
                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3 mb-4"
                                            placeholder="Pet Name"
                                            {...register(`pets.${step - 1}.name`, {
                                                required: 'Pet Name is required',
                                            })}
                                        />
                                        {errors.pets?.[step - 1]?.name && (
                                            <span className="text-red-500">
                                                {errors.pets[step - 1].name.message}
                                            </span>
                                        )}

                                        {/* Age */}
                                        <input
                                            type="number"
                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3 mb-4"
                                            placeholder="Pet Age"
                                            {...register(`pets.${step - 1}.age`, {
                                                required: 'Pet Age is required',
                                                min: 0,
                                            })}
                                        />
                                        {errors.pets?.[step - 1]?.age && (
                                            <span className="text-red-500">
                                                {errors.pets[step - 1].age.message}
                                            </span>
                                        )}

                                        {/* Gender */}
                                        <select
                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3 mb-4"
                                            {...register(`pets.${step - 1}.gender`, {
                                                required: 'Gender is required',
                                            })}
                                        >
                                            <option value="">Select Gender</option>
                                            <option value="male">Male</option>
                                            <option value="female">Female</option>
                                        </select>

                                        {/* Pet Type */}
                                        <select
                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3 mb-4"
                                            {...register(`pets.${step - 1}.petType`, {
                                                required: 'Pet Type is required',
                                            })}
                                        >
                                            <option value="">Select Pet Type</option>
                                            {Object.keys(petBreedData).map((type) => (
                                                <option key={type} value={type}>
                                                    {type}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.pets?.[step - 1]?.petType && (
                                            <span className="text-red-500">
                                                {errors.pets[step - 1].petType.message}
                                            </span>
                                        )}

                                        {/* Breed */}
                                        <select
                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3 mb-4"
                                            {...register(`pets.${step - 1}.breed`, {
                                                required: 'Breed is required',
                                            })}
                                            disabled={!currentPet.petType}
                                        >
                                            <option value="">Select Breed</option>
                                            {currentPet.petType &&
                                                petBreedData[currentPet.petType]?.map((breed) => (
                                                    <option key={breed} value={breed}>
                                                        {breed}
                                                    </option>
                                                ))}
                                        </select>
                                        {errors.pets?.[step - 1]?.breed && (
                                            <span className="text-red-500">
                                                {errors.pets[step - 1].breed.message}
                                            </span>
                                        )}

                                        {/* Vet Name */}
                                        <input
                                            type="text"
                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3 mb-4"
                                            placeholder="Present Vet Name"
                                            {...register(`pets.${step - 1}.presentVetName`, {
                                                required: 'Vet Name is required',
                                            })}
                                        />

                                        {/* Vet Contact */}
                                        <input
                                            type="tel"
                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3 mb-4"
                                            placeholder="Present Vet Contact No"
                                            {...register(`pets.${step - 1}.presentVetContactNo`, {
                                                required: 'Contact No is required',
                                                pattern: {
                                                    value: /^[0-9]{10}$/,
                                                    message: 'Enter a valid 10-digit number',
                                                },
                                            })}
                                        />

                                        {/* Food Type */}
                                        <div className="mb-4">
                                            <label className="text-sm font-medium text-[#888888] mb-1 block">
                                                Food Type
                                            </label>
                                            <div className="flex gap-4">
                                                <label className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        value="commercial"
                                                        {...register(`pets.${step - 1}.foodType`, {
                                                            required: 'Select food type',
                                                        })}
                                                        className="mr-2"
                                                    />
                                                    Commercial / Packed Food
                                                </label>
                                                <label className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        value="cookedMeal"
                                                        {...register(`pets.${step - 1}.foodType`)}
                                                        className="mr-2"
                                                    />
                                                    Home Cooked Food
                                                </label>
                                            </div>
                                        </div>

                                        {/* Medical Condition */}
                                        <div className="mb-4">
                                            <label className="text-sm font-medium text-[#888888] mb-1 block">
                                                Any Medical Condition?
                                            </label>
                                            <div className="flex gap-4">
                                                <label className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        value="yes"
                                                        {...register(
                                                            `pets.${step - 1}.hasMedicalCondition`,
                                                            {
                                                                required: 'Select one',
                                                            }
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
                                                            `pets.${step - 1}.hasMedicalCondition`
                                                        )}
                                                        className="mr-2"
                                                    />
                                                    No
                                                </label>
                                            </div>
                                        </div>

                                        {currentPet.hasMedicalCondition === 'yes' && (
                                            <input
                                                type="text"
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3 mb-4"
                                                placeholder="Medical Condition Name"
                                                {...register(
                                                    `pets.${step - 1}.medicalConditionName`,
                                                    {
                                                        required: 'Condition Name required',
                                                    }
                                                )}
                                            />
                                        )}

                                        {/* Navigation Buttons */}
                                        <div className="flex justify-between mt-6 gap-4">
                                            {step > 1 && (
                                                <button
                                                    type="button"
                                                    className="w-full text-white bg-gray-500 rounded-lg py-2.5"
                                                    onClick={() => setStep(step - 1)}
                                                >
                                                    Prev
                                                </button>
                                            )}
                                            {step < numPets ? (
                                                <button
                                                    type="button"
                                                    className="w-full text-white bg-[#58b9d0] rounded-lg py-2.5"
                                                    onClick={() => setStep(step + 1)}
                                                >
                                                    Next
                                                </button>
                                            ) : (
                                                <button
                                                    type="submit"
                                                    className="w-full text-white bg-green-600 hover:bg-black rounded-lg py-2.5"
                                                >
                                                    Submit
                                                </button>
                                            )}
                                        </div>
                                    </form>
                                )}
                            </div>
                            <div className="w-6/12 hidden lg:block">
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
