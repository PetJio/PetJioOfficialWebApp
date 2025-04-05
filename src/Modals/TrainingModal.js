import { Modal } from 'flowbite-react';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';

const TrainingModal = ({ isOpen, setIsOpen }) => {
    const [error, setError] = useState([]);
    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {};

    const trainingType = useWatch({
        control,
        name: 'trainingType',
    });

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
                                        Training Details
                                    </h1>
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        {/* Name and Basic Details */}
                                        {/*<div className="mb-4">*/}
                                        {/*    <input type="text" placeholder="Name" {...register("name", { required: true })} className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3" />*/}
                                        {/*    {errors.name && <p className="text-red-500">This field is required</p>}*/}
                                        {/*</div>*/}
                                        {/*<div className="mb-4">*/}
                                        {/*    <input type="text" placeholder="Other Basic Details" {...register("basicDetails", { required: true })} className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3" />*/}
                                        {/*    {errors.basicDetails && <p className="text-red-500">This field is required</p>}*/}
                                        {/*</div>*/}

                                        {/* Certification */}
                                        <div className="mb-4">
                                            <select
                                                {...register('certification', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">Certified Trainer?</option>
                                                <option value="yes">Yes</option>
                                                <option value="no">No</option>
                                            </select>
                                            {errors.certification && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Training Type */}
                                        <div className="mb-4">
                                            <select
                                                {...register('trainingType', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">Select Training Type</option>
                                                <option value="board-training">
                                                    Board & Train
                                                </option>
                                                <option value="basic-obedience">
                                                    Basic Obedience
                                                </option>
                                                <option value="specialized-training">
                                                    Specialized Training
                                                </option>
                                                <option value="specialized-training">
                                                    Behavioral Correction
                                                </option>
                                                <option value="specialized-training">
                                                    All of the above
                                                </option>
                                            </select>
                                            {errors.trainingType && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Basic Obedience Options */}
                                        {trainingType === 'basic-obedience' && (
                                            <div className="mb-4">
                                                <label className="block text-gray-700 text-sm font-bold mb-2">
                                                    Basic Obedience Options:
                                                </label>
                                                <div className="flex items-center mb-2">
                                                    <input
                                                        type="checkbox"
                                                        {...register('homeVisit')}
                                                        className="form-checkbox h-5 w-5 text-gray-600"
                                                    />
                                                    <label className="ml-2 text-gray-700">
                                                        Home Visit
                                                    </label>
                                                </div>
                                                <div className="flex items-center">
                                                    <input
                                                        type="checkbox"
                                                        {...register('inTrainingSchool')}
                                                        className="form-checkbox h-5 w-5 text-gray-600"
                                                    />
                                                    <label className="ml-2 text-gray-700">
                                                        In Training School
                                                    </label>
                                                </div>
                                            </div>
                                        )}

                                        {/* Training Center Name & Address */}
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="Training Center Name & Address"
                                                {...register('trainingCenter', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.trainingCenter && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Home Visit or Onsite */}
                                        <div className="mb-4">
                                            <select
                                                {...register('trainingLocation', {
                                                    required: true,
                                                })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">Training Location</option>
                                                <option value="home-visit">Home Visit</option>
                                                <option value="onsite">At own facility</option>
                                            </select>
                                            {errors.trainingLocation && (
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

export default TrainingModal;
