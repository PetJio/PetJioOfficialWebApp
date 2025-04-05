import { Modal } from 'flowbite-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';

const GroomingModal = ({ isOpen, setIsOpen }) => {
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
                                        Grooming Details
                                    </h1>
                                    <div>
                                        <form onSubmit={handleSubmit(onSubmit)}>
                                            {/* Current Work Status */}
                                            <div className="mb-4">
                                                <select
                                                    {...register('workStatus', { required: true })}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="own">
                                                        Select Current Work Status
                                                    </option>
                                                    <option value="own">Own Parlour</option>
                                                    <option value="working">Working</option>
                                                </select>
                                                {errors.workStatus && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Parlour Name */}
                                            <div className="mb-4">
                                                <input
                                                    type="text"
                                                    placeholder="Parlour Name"
                                                    {...register('parlourName', { required: true })}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                                {errors.parlourName && (
                                                    <p className="text-red-500">
                                                        Parlour Name is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Address */}
                                            <div className="mb-4">
                                                <input
                                                    type="text"
                                                    placeholder="Address"
                                                    {...register('address', { required: true })}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                                {errors.address && (
                                                    <p className="text-red-500">
                                                        Address is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Visit Type */}
                                            <div className="mb-4">
                                                <select
                                                    {...register('visitType', { required: true })}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">
                                                        Select Current Visit Type
                                                    </option>
                                                    <option value="home">Home Visit</option>
                                                    <option value="parlour">Parlour Visit</option>
                                                </select>
                                                {errors.visitType && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Experience */}
                                            <div className="mb-4">
                                                <input
                                                    type="number"
                                                    placeholder="Experience (Years)"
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

                                            {/* Grooming Certification */}
                                            <div className="mb-4">
                                                <input
                                                    type="text"
                                                    placeholder="Grooming Certification (if any)"
                                                    {...register('certification')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                            </div>

                                            {/* Category */}
                                            <div className="mb-4">
                                                <input
                                                    type="text"
                                                    placeholder="Category"
                                                    {...register('category', { required: true })}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                                {errors.category && (
                                                    <p className="text-red-500">
                                                        Category is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Breed Size */}
                                            <div className="mb-4">
                                                <input
                                                    type="text"
                                                    placeholder="Breed Size"
                                                    {...register('breedSize', { required: true })}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                                {errors.breedSize && (
                                                    <p className="text-red-500">
                                                        Breed Size is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Services */}
                                            <div className="mb-4">
                                                <textarea
                                                    placeholder="Services Name & Description"
                                                    {...register('services', { required: true })}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                ></textarea>
                                                {errors.services && (
                                                    <p className="text-red-500">
                                                        Services information is required
                                                    </p>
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
export default GroomingModal;
