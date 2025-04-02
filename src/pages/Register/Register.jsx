import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useForm } from 'react-hook-form';

const Gallery = () => {
    useEffect(() => {
        AOS.init();
    }, []);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        console.log(data);
    };

    const [serviceType, setServiceType] = useState('');

    const renderFields = () => {
        switch (serviceType) {
            case 'Grooming':
                return (
                    <>
                        <FormInput
                            label="Online/Visit"
                            name="visitType"
                            register={register}
                            errors={errors}
                            required
                        />
                        <FormInput
                            label="Experience"
                            name="experience"
                            register={register}
                            errors={errors}
                            required
                        />
                        <FormInput
                            label="Experience Certificate (if any)"
                            name="certificate"
                            register={register}
                        />
                        <FormInput
                            label="Category"
                            name="category"
                            register={register}
                            errors={errors}
                            required
                        />
                        <FormInput
                            label="Breed"
                            name="breed"
                            register={register}
                            errors={errors}
                            required
                        />
                    </>
                );
            case 'Veterinary':
                return (
                    <>
                        <FormInput
                            label="Online/Visit"
                            name="visitType"
                            register={register}
                            errors={errors}
                            required
                        />
                        <FormInput
                            label="Specialization (Surgeon, Ortho, etc.)"
                            name="specialization"
                            register={register}
                        />
                        <FormInput
                            label="Registration Number"
                            name="regNum"
                            register={register}
                            errors={errors}
                            required
                        />
                        <FormInput
                            label="Qualification"
                            name="qualification"
                            register={register}
                            errors={errors}
                            required
                        />
                    </>
                );
            case 'Boarding':
                return (
                    <>
                        <FormInput
                            label="Home Boarding/Commercial/Canal Setup"
                            name="boardingType"
                            register={register}
                            errors={errors}
                            required
                        />
                        <FormInput
                            label="Address"
                            name="address"
                            register={register}
                            errors={errors}
                            required
                        />
                        <FormInput label="Area of House" name="area" register={register} />
                        <FormInput
                            label="AC/Non-AC"
                            name="ac"
                            register={register}
                            errors={errors}
                            required
                        />
                        <FormInput
                            label="Helper/Self-Help"
                            name="helper"
                            register={register}
                            errors={errors}
                            required
                        />
                    </>
                );
            case 'Training':
                return (
                    <>
                        <FormInput
                            label="Home Visit/Onsite"
                            name="trainingType"
                            register={register}
                            errors={errors}
                            required
                        />
                        <FormInput
                            label="Trainer Name"
                            name="trainerName"
                            register={register}
                            errors={errors}
                            required
                        />
                        <FormInput
                            label="Certification (Y/N)"
                            name="certification"
                            register={register}
                            errors={errors}
                            required
                        />
                        <FormInput
                            label="Training Packages"
                            name="packages"
                            register={register}
                            errors={errors}
                            required
                        />
                    </>
                );
            default:
                return <p>Please select a valid service</p>;
        }
    };

    return (
        <div className="max-w-6xl mx-auto py-12 lg:py-24">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700">
                        Select Service Type
                    </label>
                    <select
                        className="bg-white border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-purple-300 focus:border-purple-300 block w-full py-3 px-3"
                        value={serviceType}
                        onChange={(e) => setServiceType(e.target.value)}
                    >
                        <option value="">Select a service</option>
                        <option value="Grooming">Grooming</option>
                        <option value="Veterinary">Veterinary</option>
                        <option value="Boarding">Boarding</option>
                        <option value="Training">Training</option>
                    </select>
                </div>
                {renderFields()}
                <button type="submit" className="bg-purple-300 text-white py-2 px-4 rounded-lg">
                    Submit
                </button>
            </form>
        </div>
    );
};

const FormInput = ({ label, name, register, errors, required = false }) => (
    <div className="mb-4">
        <input
            type="text"
            className="bg-white border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-purple-300 focus:border-purple-300 block w-full py-3 px-3"
            {...register(name, { required: required ? `${label} is required` : false })}
            placeholder={label}
        />
        {errors[name] && <span className="text-red-500 text-sm">{errors[name].message}</span>}
    </div>
);

export default Gallery;
