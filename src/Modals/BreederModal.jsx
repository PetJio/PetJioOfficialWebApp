import { Modal } from 'flowbite-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';

const BreederModal = ({ isOpen, setIsOpen }) => {
    const [error, setError] = useState([]);
    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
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
                                        Breeder Details
                                    </h1>
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        {/* Type of Pet */}
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="Type of Pet"
                                                {...register('petType', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.petType && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Type of Breed */}
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="Type of Breed"
                                                {...register('breedType', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.breedType && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Government Registered */}
                                        <div className="mb-4">
                                            <select
                                                {...register('governmentRegistered', {
                                                    required: true,
                                                })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">Government Registered?</option>
                                                <option value="yes">Yes</option>
                                                <option value="no">No</option>
                                            </select>
                                            {errors.governmentRegistered && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Registration/Licence Number */}
                                        {watch('governmentRegistered') === 'yes' && (
                                            <div className="mb-4">
                                                <input
                                                    type="text"
                                                    placeholder="Registration/Licence Number"
                                                    {...register('registrationNumber', {
                                                        required: true,
                                                    })}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                                {errors.registrationNumber && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>
                                        )}

                                        {/* Number of Years in Breeding */}
                                        <div className="mb-4">
                                            <input
                                                type="number"
                                                placeholder="Number of Years in Breeding"
                                                {...register('yearsInBreeding', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.yearsInBreeding && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Certifications in India */}
                                        <div className="mb-4">
                                            <select
                                                {...register('certificationsInIndia', {
                                                    required: true,
                                                })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">
                                                    Any Certifications in India?
                                                </option>
                                                <option value="yes">Yes</option>
                                                <option value="no">No</option>
                                            </select>
                                            {errors.certificationsInIndia && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Number of Pets with Certifications */}
                                        {watch('certificationsInIndia') === 'yes' && (
                                            <div className="mb-4">
                                                <input
                                                    type="number"
                                                    placeholder="Number of Pets with Certifications"
                                                    {...register('numberOfCertifiedPets', {
                                                        required: true,
                                                    })}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                                {errors.numberOfCertifiedPets && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>
                                        )}

                                        {/* Championship Wins */}
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="Any Championship Wins?"
                                                {...register('championshipWins')}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                        </div>

                                        {/* Litter Registration and KCI Certification */}
                                        <div className="mb-4">
                                            <select
                                                {...register('litterRegistration', {
                                                    required: true,
                                                })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">
                                                    Litter Registration and KCI Certification?
                                                </option>
                                                <option value="yes">Yes</option>
                                                <option value="no">No</option>
                                            </select>
                                            {errors.litterRegistration && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Transportation Service */}
                                        <div className="mb-4">
                                            <select
                                                {...register('transportationService', {
                                                    required: true,
                                                })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">
                                                    Provide Transportation Service?
                                                </option>
                                                <option value="yes">Yes</option>
                                                <option value="no">No</option>
                                            </select>
                                            {errors.transportationService && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Transportation Scope */}
                                        {watch('transportationService') === 'yes' && (
                                            <div className="mb-4">
                                                <select
                                                    {...register('transportationScope', {
                                                        required: true,
                                                    })}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">
                                                        Select Transportation Scope
                                                    </option>
                                                    <option value="local">Local</option>
                                                    <option value="domestic">Domestic</option>
                                                    <option value="international">
                                                        International
                                                    </option>
                                                </select>
                                                {errors.transportationScope && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>
                                        )}

                                        {/* Submit Button */}
                                        <button className="text-white bg-[#58b9d0] font-Manrope font-medium mb-2 hover:bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg lg:text-xl w-full px-5 py-2.5 text-center">
                                            Submit
                                        </button>
                                    </form>
                                    {error &&
                                        error?.data?.map((err) => (
                                            <div
                                                className="text-center mt-5 text-red-600"
                                                key={err?.message}
                                            >
                                                {err?.message}
                                            </div>
                                        ))}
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
