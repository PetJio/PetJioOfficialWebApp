import { Modal } from 'flowbite-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';

const PetStoreModal = ({ isOpen, setIsOpen }) => {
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
                                        Pet Store Details
                                    </h1>
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        {/* Bakery Services */}
                                        <div className="mb-4">
                                            <select
                                                {...register('bakeryServices', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">Bakery Services</option>
                                                <option value="yes">Yes</option>
                                                <option value="no">No</option>
                                            </select>
                                            {errors.bakeryServices && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Dog Food Suppliers */}
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="Dog Food Suppliers"
                                                {...register('dogFoodSuppliers', {
                                                    required: true,
                                                })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.dogFoodSuppliers && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Pet Store Location, Name, Store Number */}
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="Pet Store Location"
                                                {...register('storeLocation', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.storeLocation && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="Pet Store Name"
                                                {...register('storeName', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.storeName && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="Pet Store Number"
                                                {...register('storeNumber', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.storeNumber && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Medicine Store */}
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="Medicine Store"
                                                {...register('medicineStore', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.medicineStore && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Pet Laboratories */}
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="Pet Laboratories"
                                                {...register('petLaboratories', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.petLaboratories && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Blood Test Option */}
                                        <div className="mb-4">
                                            <select
                                                {...register('bloodTestOption', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">Blood Test Option</option>
                                                <option value="yes">Yes</option>
                                                <option value="no">No</option>
                                            </select>
                                            {errors.bloodTestOption && (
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

export default PetStoreModal;
