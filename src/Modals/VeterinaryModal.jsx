import { Modal } from 'flowbite-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';

const VeterinaryModal = ({ isOpen, setIsOpen }) => {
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
                                        Veterinary Details
                                    </h1>
                                    <div>
                                        <form onSubmit={handleSubmit(onSubmit)}>
                                            {/* Current Work Status */}
                                            <div className="mb-4">
                                                <select
                                                    {...register('workStatus', { required: true })}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">
                                                        Select Current Work Status
                                                    </option>
                                                    <option value="hospital">
                                                        Registered with Hospital
                                                    </option>
                                                    <option value="own_clinic">Own Clinic</option>
                                                    <option value="shared_clinic">
                                                        Shared Clinic
                                                    </option>
                                                    <option value="home_visits">Home Visits</option>
                                                </select>
                                                {errors.workStatus && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Specialization */}
                                            <div className="mb-4">
                                                <input
                                                    type="text"
                                                    placeholder="Specialization (e.g., Surgeon, Ortho)"
                                                    {...register('specialization')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                            </div>

                                            {/* Registration Number */}
                                            <div className="mb-4">
                                                <input
                                                    type="text"
                                                    placeholder="Registration Number"
                                                    {...register('regNumber', { required: true })}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                                {errors.regNumber && (
                                                    <p className="text-red-500">
                                                        Registration Number is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Qualification */}
                                            <div className="mb-4">
                                                <input
                                                    type="text"
                                                    placeholder="Qualification"
                                                    {...register('qualification', {
                                                        required: true,
                                                    })}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                                {errors.qualification && (
                                                    <p className="text-red-500">
                                                        Qualification is required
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

                                            {/* Registration Certificate */}
                                            <div className="mb-4">
                                                <input
                                                    type="file"
                                                    {...register('regCertificate')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-2 px-3"
                                                />
                                            </div>

                                            {/* Online Consultation */}
                                            <div className="mb-4 flex items-center gap-2">
                                                <input
                                                    type="checkbox"
                                                    {...register('onlineConsultation')}
                                                    className="h-5 w-5 text-[#f1d9ff] border border-[#dfdfdf] rounded focus:ring-[#f1d9ff] focus:border-[#f1d9ff]"
                                                />
                                                <label className="text-sm text-[#888888]">
                                                    Provide Online Consultation
                                                </label>
                                            </div>

                                            {/* Submit Button */}
                                            <button className="text-white bg-[#58b9d0] font-Manrope font-medium mb-2 hover:bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg lg:text-xl w-full px-5 py-2.5 text-center">
                                                Submit
                                            </button>
                                        </form>
                                        {error && (
                                            <>
                                                {error?.data?.map((err) => (
                                                    <div
                                                        className="text-center mt-5 text-red-600"
                                                        key={err?.message}
                                                    >
                                                        {err?.message}
                                                    </div>
                                                ))}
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
export default VeterinaryModal;
