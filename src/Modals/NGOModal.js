import { Modal } from 'flowbite-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';

const NGOModal = ({ isOpen, setIsOpen }) => {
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
                                        NGO Details
                                    </h1>
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        {/* Own Facility/Rented Facility/At Home */}
                                        <div className="mb-4">
                                            <select
                                                {...register('facilityType', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">Facility Type</option>
                                                <option value="own">Own Facility</option>
                                                <option value="rented">Rented Facility</option>
                                                <option value="home">At Home</option>
                                            </select>
                                            {errors.facilityType && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Facility Size */}
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="Facility Size"
                                                {...register('facilitySize', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.facilitySize && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Number of Pets Currently */}
                                        <div className="mb-4">
                                            <input
                                                type="number"
                                                placeholder="Number of Pets Currently"
                                                {...register('currentPets', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.currentPets && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Max Capacity */}
                                        <div className="mb-4">
                                            <input
                                                type="number"
                                                placeholder="Max Capacity"
                                                {...register('maxCapacity', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.maxCapacity && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* All Facilities */}
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="All Facilities"
                                                {...register('facilities', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.facilities && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Do you have ambulance */}
                                        <div className="mb-4">
                                            <select
                                                {...register('hasAmbulance', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">Do you have ambulance?</option>
                                                <option value="yes">Yes</option>
                                                <option value="no">No</option>
                                            </select>
                                            {errors.hasAmbulance && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Do you want to actively participate in fund raising through Petjio */}
                                        <div className="mb-4">
                                            <select
                                                {...register('fundRaising', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">
                                                    Participate in Fund Raising?
                                                </option>
                                                <option value="yes">Yes</option>
                                                <option value="no">No</option>
                                            </select>
                                            {errors.fundRaising && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Provide Pets for Physical/Virtual Adoption */}
                                        <div className="mb-4">
                                            <select
                                                {...register('adoptionType', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">Adoption Type</option>
                                                <option value="physical">Physical Adoption</option>
                                                <option value="virtual">Virtual Adoption</option>
                                                <option value="both">Both</option>
                                            </select>
                                            {errors.adoptionType && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Distress Call Support */}
                                        <div className="mb-4">
                                            <select
                                                {...register('distressSupport', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">
                                                    Provide Distress Call Support?
                                                </option>
                                                <option value="yes">Yes</option>
                                                <option value="no">No</option>
                                            </select>
                                            {errors.distressSupport && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Primary Contact Person */}
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="Primary Contact Person (Name)"
                                                {...register('contactName', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.contactName && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="Contact Number"
                                                {...register('contactNumber', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            {errors.contactNumber && (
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

export default NGOModal;
