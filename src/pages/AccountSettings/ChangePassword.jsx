import { Label, TextInput } from 'flowbite-react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';

import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { resetPassWord } from '../../reducers/ResetPasswordSlice';

const ChangePassword = () => {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm();
    const dispatch = useDispatch();
    const onSubmit = (data) => {
        dispatch(resetPassWord(data)).then((res) => {
            console.log('Res', res);
            if (res?.payload?.status_code === 200) {
                toast.success(res?.payload?.message);
            } else if (res?.payload?.message?.status_code === 422) {
                toast.error(res?.payload?.message?.data?.[0]?.message);
            }
        });
    };
    const password = watch('password');
    return (
        <>
            {/* <form onSubmit={handleSubmit(onSubmit)}>
        <ToastContainer />
        <div className="pt-6">
          <div className="common-section-box-content">
            <div className="mb-3">
              <div className="w-full">
                <div className="mb-1 block">
                  <Label>Old Password</Label>
                </div>
                <TextInput
                  id="base"
                  type="password"
                  sizing="md"
                  placeholder="Enter Old Password"
                  {...register("oldPassword", { required: true })}
                />
                {errors?.oldPassword && (
                  <h6 className="text-red-600">Old Password is Required</h6>
                )}
              </div>
            </div>
            <div className="mb-3">
              <div className="w-full">
                <div className="mb-1 block">
                  <Label>New Password</Label>
                </div>
                <TextInput
                  id="base"
                  type="password"
                  sizing="md"
                  placeholder="Enter New Password"
                  {...register("newPassword", { required: true })}
                />
                {errors?.newPassword && (
                  <h6 className="text-red-600">New Password is Required</h6>
                )}
              </div>
            </div>
            <div className="mb-3">
              <div className="w-full">
                <div className="mb-1 block">
                  <Label>Confirm Password</Label>
                </div>
                <TextInput
                  id="base"
                  type="password"
                  sizing="md"
                  placeholder="Enter Confirm Password"
                  {...register("confirmPassword", {
                    required: true,
                    validate: (value) =>
                      value === password || "Password do not Match",
                  })}
                />
                {console.log("error: ", errors?.confirmPassword)}
                {errors?.confirmPassword && (
                  <h6 className="text-red-600">
                    {errors.confirmPassword.message}
                  </h6>
                )}
              </div>
            </div>
            <div className="flex justify-center items-center mt-5">
              <button
                type="submit"
                className="bg-[#ff1a03] text-white hover:bg-[#484747] px-7 py-2.5 rounded-md text-sm uppercase font-medium"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </form> */}

            <div>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="pt-6">
                        <div className="common-section-box-content">
                            <div className="">
                                <div className="w-full mb-3">
                                    <div className="mb-1 block">
                                        <Label>Old Password</Label>
                                    </div>
                                    <TextInput
                                        type="password"
                                        sizing="md"
                                        {...register('old_password', { required: true })}
                                    />
                                    {errors?.old_password && (
                                        <h6 className="text-red-600">Old Password is Required</h6>
                                    )}
                                </div>
                                <div className="w-full mb-3">
                                    <div className="mb-1 block">
                                        <Label>New Password</Label>
                                    </div>
                                    <TextInput
                                        type="password"
                                        sizing="md"
                                        {...register('password', { required: true })}
                                    />
                                    {errors?.password && (
                                        <h6 className="text-red-600">New Password is Required</h6>
                                    )}
                                </div>
                                <div className="w-full mb-3">
                                    <div className="mb-1 block">
                                        <Label>Confirm Password</Label>
                                    </div>
                                    <TextInput
                                        type="password"
                                        sizing="md"
                                        {...register('confirm_password', {
                                            required: true,
                                            validate: (value) =>
                                                value === password || 'Password do not Match',
                                        })}
                                    />
                                    {errors?.confirm_password && (
                                        <h6 className="text-red-600">
                                            {errors.confirm_password.message}
                                        </h6>
                                    )}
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
            </div>
        </>
    );
};
export default ChangePassword;
