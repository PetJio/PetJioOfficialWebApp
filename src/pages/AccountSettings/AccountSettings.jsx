import React, { useEffect, useState } from 'react';

import {
    Label,
    // Select,
    TextInput,
    // Datepicker,
    Radio,
    Textarea,
    FileInput,
    Datepicker,
} from 'flowbite-react';
import { Select as FlowbiteSelect } from 'flowbite-react';
import { Controller, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import Select from 'react-select';
import { toast, ToastContainer } from 'react-toastify';
import { MdDelete, MdEdit } from 'react-icons/md';
// import { viewProfile } from "../../reducers/ProfileSlice";
import { updateProfile } from '../../reducers/AuthSlice';
import { getProfile } from '../../reducers/AuthSlice';
import { uploadAvatar } from '../../reducers/AuthSlice.js';
import ChangePassword from './ChangePassword.jsx';

const AccountSettings = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { profileData } = useSelector((state) => state?.auth);
    const [selectedFile, setSelectedFile] = useState(null);
    console.log('profileData', profileData);
    useEffect(() => {
        dispatch(getProfile());
    }, []);
    const {
        register,
        handleSubmit,
        watch,
        control,
        setValue,
        formState: { errors },
    } = useForm();
    useEffect(() => {
        setValue('first_name', profileData?.userDetails?.first_name);
        setValue('last_name', profileData?.userDetails?.last_name);
        setValue('email', profileData?.userDetails?.email);
        setValue('phone', profileData?.userDetails?.phone);
    }, []);
    const onSubmit = (data) => {
        console.log('Data', data);

        dispatch(updateProfile(data)).then((res) => {
            console.log('Res', res);
            if (res?.payload?.status_code === 200) {
                toast.success(res?.payload?.message);
                dispatch(getProfile());
            }
        });
    };
    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
            const formData = new FormData();
            formData.append('avatar', file);
            dispatch(uploadAvatar(formData)).then((res) => {
                console.log('Res: ', res);
                if (res?.payload?.status_code === 200) {
                    dispatch(getProfile());
                }
            });
        }
    };
    return (
        <div>
            <div>
                <ToastContainer />
                <div className="bg-white rounded-2xl p-10 mb-4 flex gap-10">
                    <div className="w-8/12">
                        <div className="account_setting_section">
                            <h2 className="text-3xl font-semibold pb-0">Personal Details</h2>
                            <div>
                                <form onSubmit={handleSubmit(onSubmit)}>
                                    <div className="pt-6">
                                        <div className="common-section-box-content">
                                            <div className="lg:flex gap-8 mb-4">
                                                <div className="account_user_section w-8/12 lg:w-4/12 mb-2 lg:mb-0">
                                                    {profileData?.userDetails?.avatar !== null ? (
                                                        <img
                                                            src={
                                                                profileData?.base +
                                                                '/' +
                                                                profileData?.userDetails?.avatar
                                                            }
                                                            alt="Profile Preview"
                                                            className="object-cover w-full h-full rounded-lg"
                                                        />
                                                    ) : (
                                                        <img
                                                            src={photorealisticImage}
                                                            alt="Profile Preview"
                                                            className="object-cover w-full h-full rounded-lg"
                                                        />
                                                    )}
                                                    <div className="absolute right-1 top-1">
                                                        <button
                                                            type="button"
                                                            className="bg-white p-2 rounded-full shadow-md text-[#757575] hover:bg-[#ff1a03] hover:text-white"
                                                        >
                                                            <FileInput
                                                                className="absolute opacity-0 h-3 w-5 border border-black"
                                                                id="file"
                                                                accept="image/*"
                                                                onChange={handleFileChange}
                                                            />
                                                            <MdEdit className="text-xl" />
                                                        </button>
                                                    </div>
                                                    &nbsp;
                                                </div>
                                            </div>
                                            <div className="lg:flex gap-6 mb-3">
                                                <div className="w-full lg:w-6/12">
                                                    <div className="mb-1 block">
                                                        <Label>First Name </Label>
                                                    </div>
                                                    <TextInput
                                                        id="base"
                                                        type="text"
                                                        sizing="md"
                                                        {...register('first_name', {
                                                            required: true,
                                                        })}
                                                    />
                                                </div>
                                                <div className="w-full lg:w-6/12">
                                                    <div className="mb-1 block">
                                                        <Label>Last Name </Label>
                                                    </div>
                                                    <TextInput
                                                        id="base"
                                                        type="text"
                                                        sizing="md"
                                                        {...register('last_name', {
                                                            required: true,
                                                        })}
                                                    />
                                                </div>
                                            </div>
                                            <div className="lg:flex gap-6 mb-3">
                                                <div className="w-full lg:w-6/12">
                                                    <div className="mb-1 block">
                                                        <Label>
                                                            Email{' '}
                                                            <span className="text-[#ff1a03]"></span>
                                                        </Label>
                                                    </div>
                                                    <TextInput
                                                        id="base"
                                                        type="text"
                                                        sizing="md"
                                                        required
                                                        {...register('email', {
                                                            required: 'Email is required',
                                                            pattern: {
                                                                value: /\S+@\S+\.\S+/,
                                                                message:
                                                                    'Entered value does not match email format',
                                                            },
                                                        })}
                                                    />
                                                </div>
                                                {/* <div className="w-full lg:w-6/12">
                          <div className="mb-1 block">
                            <Label>Phone</Label>
                          </div>
                          <TextInput
                            id="base"
                            type="number"
                            sizing="md"
                            {...register("phone", {
                              pattern: {
                                value: /^(0|[1-9]\d*)(\.\d+)?$/,
                                message: "Only numbers are allowed",
                              },
                            })}
                          />
                        
                        </div> */}
                                            </div>

                                            <div className="gap-4 my-6">
                                                <button
                                                    type="submit"
                                                    className="bg-[#626adf] text-white hover:bg-[#1a9bd9] px-7 py-2 rounded-md text-base font-medium"
                                                >
                                                    Save
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div className="w-4/12">
                        <div className="account_setting_section">
                            <h2 className="text-3xl font-semibold pb-0">Update password</h2>
                            {/* <div>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="pt-6">
                    <div className="common-section-box-content">
                      <div className="">
                        <div className="w-full mb-3">
                          <div className="mb-1 block">
                            <Label>Old Password</Label>
                          </div>
                          <TextInput type="password" sizing="md" />
                        </div>
                        <div className="w-full mb-3">
                          <div className="mb-1 block">
                            <Label>New Password</Label>
                          </div>
                          <TextInput type="password" sizing="md" />
                        </div>
                        <div className="w-full mb-3">
                          <div className="mb-1 block">
                            <Label>Confirm Password</Label>
                          </div>
                          <TextInput type="password" sizing="md" />
                        </div>
                      </div>
                      <div className="gap-4 my-6">
                        <button
                          type="submit"
                          className="bg-[#626adf] text-white hover:bg-[#1a9bd9] px-7 py-2 rounded-md text-base font-medium"
                        >
                          Update
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div> */}
                            <ChangePassword />
                        </div>
                    </div>
                </div>

                {/* Account Deletion Section */}
                <div className="bg-white rounded-2xl p-10 mb-4">
                    <div className="account_setting_section">
                        <h2 className="text-3xl font-semibold pb-4 text-red-600">Danger Zone</h2>
                        <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
                            <div className="flex items-start gap-4">
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-red-900 mb-2">Delete Account Permanently</h3>
                                    <p className="text-red-800 mb-4">
                                        <strong>⚠️ Warning:</strong> Permanently delete your account and all associated data.
                                        This action cannot be undone. All your profile information, history, and data will be permanently removed.
                                    </p>
                                    <button
                                        onClick={() => navigate('/account-deactivation')}
                                        className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105"
                                    >
                                        Delete Account
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountSettings;
