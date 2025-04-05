import { Modal } from 'flowbite-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';

const BoardingModal = ({ isOpen, setIsOpen }) => {
    const [error, setError] = useState([]);
    const {
        register,
        handleSubmit,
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
                                        Boarding Details
                                    </h1>
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        {/* Boarding Type */}
                                        <div className="mb-4">
                                            <select
                                                {...register('boardingType', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">Select Boarding Type</option>
                                                <option value="home">Home Boarding</option>
                                                <option value="commercial">
                                                    Commercial/Kennel Setup
                                                </option>
                                            </select>
                                            {errors.boardingType && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Address & Details */}
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="Address and Details"
                                                {...register('address', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.address && (
                                                <p className="text-red-500">Address is required</p>
                                            )}
                                        </div>

                                        {/* Area of House */}
                                        <div className="mb-4">
                                            <input
                                                type="number"
                                                placeholder="Area of House (sq. feet)"
                                                {...register('houseArea', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.houseArea && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* AC/Non-AC */}
                                        <div className="mb-4">
                                            <select
                                                {...register('ac', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">AC/Non-AC</option>
                                                <option value="ac">AC</option>
                                                <option value="non-ac">Non-AC</option>
                                            </select>
                                            {errors.ac && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Helper Availability */}
                                        <div className="mb-4">
                                            <select
                                                {...register('helper', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">Helper Availability</option>
                                                <option value="self">Self Help</option>
                                                <option value="helper">Have Helper</option>
                                            </select>
                                            {errors.helper && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Number of Years in Business */}
                                        <div className="mb-4">
                                            <input
                                                type="number"
                                                placeholder="Years in Business"
                                                {...register('experience', {
                                                    required: true,
                                                    min: 0,
                                                })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.experience && (
                                                <p className="text-red-500">
                                                    Valid experience is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Food Option */}
                                        <div className="mb-4">
                                            <select
                                                {...register('foodOption', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">Select Food Option</option>
                                                <option value="commercial">Commercial Food</option>
                                                <option value="home-cooked">Home Cooked</option>
                                            </select>
                                            {errors.foodOption && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Walk and Duration */}
                                        <div className="mb-4">
                                            <select
                                                {...register('walk', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">Select Walk Option</option>
                                                <option value="no-walk">No Walk</option>
                                                <option value="1">1 Walk</option>
                                                <option value="2">2 Walks</option>
                                            </select>
                                            {errors.walk && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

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
export default BoardingModal;
