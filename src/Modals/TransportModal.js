import { Modal } from 'flowbite-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';

const TransportModal = ({ isOpen, setIsOpen }) => {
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
                                        Transport Details
                                    </h1>
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        {/* Transport Type */}
                                        <div className="mb-4">
                                            <select
                                                {...register('transportType', { required: true })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">Select Transport Type</option>
                                                <option value="intra-city">Intra-City</option>
                                                <option value="inter-city">Inter-City</option>
                                                <option value="Domestic">Domestic</option>
                                                <option value="international">International</option>
                                            </select>
                                            {errors.transportType && (
                                                <p className="text-red-500">
                                                    This field is required
                                                </p>
                                            )}
                                        </div>

                                        {/* Vehicle Type and Number for Intra-City and Inter-City */}
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="Type of Vehicle"
                                                {...register('vehicleType')}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            />
                                            <input
                                                type="number"
                                                placeholder="Number of Vehicles"
                                                {...register('vehicleNumber')}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3 mt-2"
                                            />
                                            <input
                                                type="text"
                                                placeholder="Vehicle Registration Number"
                                                {...register('vehicleRegNumber')}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3 mt-2"
                                            />
                                        </div>

                                        {/* Transport Mode for National */}
                                        <div className="mb-4">
                                            <select
                                                {...register('nationalTransportMode')}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">
                                                    Select National Transport Mode
                                                </option>
                                                <option value="train">Train</option>
                                                <option value="road">Road</option>
                                                <option value="air">Air</option>
                                            </select>
                                        </div>

                                        {/* Transport Mode for International */}
                                        <div className="mb-4">
                                            <select
                                                {...register('internationalTransportMode')}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="air">
                                                    International Transport (Air Only)
                                                </option>
                                            </select>
                                        </div>

                                        {/* IATA Approved Crates */}
                                        <div className="mb-4">
                                            <select
                                                {...register('iataApprovedCrates', {
                                                    required: true,
                                                })}
                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                            >
                                                <option value="">
                                                    IATA Approved Crates Provided?
                                                </option>
                                                <option value="yes">Yes</option>
                                                <option value="no">No</option>
                                            </select>
                                            {errors.iataApprovedCrates && (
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

export default TransportModal;
