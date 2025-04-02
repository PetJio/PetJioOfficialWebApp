import { Label, Modal, Radio, TextInput } from 'flowbite-react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { addBillingAddress, paymentInitiation } from '../reducers/PlanSlice';
import { useEffect, useState } from 'react';
import { getProfile } from '../reducers/AuthSlice';

const AddressModal = ({ openAddressModal, setOpenAddressModal, setAddressId, addressId }) => {
    const { profileData } = useSelector((state) => state?.auth);
    const [showAddForm, setShowAddressForm] = useState(false);
    // const [addressId, setAddressId] = useState();
    const handleShowAddressForm = () => {
        setShowAddressForm(true);
    };
    const dispatch = useDispatch();
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm();
    useEffect(() => {
        dispatch(getProfile());
    }, []);
    const handleRadioChange = (id) => {
        setAddressId(id);
        console.log('Id', id);
    };
    const handleContinueWithAddress = () => {
        setOpenAddressModal(false);
    };
    const onSubmit = (data) => {
        dispatch(addBillingAddress(data)).then((res) => {
            console.log('Res', res);
            if (res?.payload?.status_code === 201) {
                setOpenAddressModal(false);
                setAddressId(res?.payload?.id);
            }
        });
    };
    console.log('profileData', profileData);

    return (
        <>
            <Modal
                show={openAddressModal}
                onClose={() => {
                    setOpenAddressModal(false), setShowAddressForm(false);
                }}
                size="2xl"
            >
                <Modal.Header className="coose_product_bg border-0 mr-2 mt-2 p-0">
                    &nbsp;
                </Modal.Header>
                <Modal.Body>
                    <>
                        {!showAddForm && profileData?.userDetails?.UserAddress?.length > 0 && (
                            <>
                                <h3 className="text-center text-2xl font-semibold mb-4">
                                    Choose Address
                                </h3>
                                {profileData?.userDetails?.UserAddress?.map((details) => {
                                    return (
                                        <>
                                            <div className="mb-3">
                                                <div className="w-10/12 mx-auto flex items-center gap-2">
                                                    <Radio
                                                        id={`plan-${details.id}`}
                                                        name="countries"
                                                        value={details?.id}
                                                        checked={addressId === details?.id}
                                                        onChange={() =>
                                                            handleRadioChange(details?.id)
                                                        }
                                                    />
                                                    <Label htmlFor="10" className="text-base">
                                                        {details?.address_line1}
                                                    </Label>
                                                </div>
                                            </div>
                                        </>
                                    );
                                })}
                                <div className="flex justify-center gap-3 mt-8">
                                    <div>
                                        <button
                                            onClick={() => handleContinueWithAddress()}
                                            className="font-medium bg-[#626adf] hover:bg-[#1a9bd9] text-white py-2 px-4 rounded-md text-sm mb-3"
                                        >
                                            Continue With this address
                                        </button>
                                    </div>
                                    <div>
                                        <button
                                            type="button"
                                            onClick={handleShowAddressForm}
                                            className="font-medium bg-[#626adf] hover:bg-[#1a9bd9] text-white py-2 px-4 rounded-md text-sm mb-3"
                                        >
                                            Add New Address
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}

                        <form onSubmit={handleSubmit(onSubmit)}>
                            <>
                                <div className="pb-4">
                                    {(profileData?.userDetails?.UserAddress?.length === 0 ||
                                        showAddForm) && (
                                        <>
                                            <div className="px-6 lg:px-8">
                                                <h3 className="text-2xl font-semibold mb-4">
                                                    Add billing address
                                                </h3>
                                                <div className="w-full lg:w-full">
                                                    <div className="mb-3">
                                                        <div className="mb-2 block">
                                                            <Label
                                                                htmlFor="base"
                                                                value="Address Line 1*"
                                                            />
                                                        </div>
                                                        <TextInput
                                                            type="text"
                                                            sizing="md"
                                                            placeholder="Address Line 1"
                                                            {...register('address_line1', {
                                                                required: true,
                                                            })}
                                                        />
                                                        {errors?.address_line1 && (
                                                            <p className="text-red-500">
                                                                Address Line 1 is Required
                                                            </p>
                                                        )}
                                                    </div>

                                                    <div className="mb-3">
                                                        <div className="mb-2 block">
                                                            <Label htmlFor="base" value="City*" />
                                                        </div>
                                                        <TextInput
                                                            type="text"
                                                            sizing="md"
                                                            placeholder="City"
                                                            {...register('city', {
                                                                required: true,
                                                            })}
                                                        />
                                                        {errors?.city && (
                                                            <p className="text-red-500">
                                                                City is Required
                                                            </p>
                                                        )}
                                                    </div>
                                                    <div className="mb-3">
                                                        <div className="mb-2 block">
                                                            <Label htmlFor="base" value="State*" />
                                                        </div>
                                                        <TextInput
                                                            type="text"
                                                            sizing="md"
                                                            placeholder="State"
                                                            {...register('state', {
                                                                required: true,
                                                            })}
                                                        />
                                                        {errors?.state && (
                                                            <p className="text-red-500">
                                                                State is Required
                                                            </p>
                                                        )}
                                                    </div>
                                                    <div className="mb-3">
                                                        <div className="mb-2 block">
                                                            <Label
                                                                htmlFor="base"
                                                                value="Postal Code*"
                                                            />
                                                        </div>
                                                        <TextInput
                                                            type="text"
                                                            sizing="md"
                                                            placeholder="Postal Code"
                                                            {...register('postal_code', {
                                                                required: true,
                                                            })}
                                                        />
                                                        {errors?.postal_code && (
                                                            <p className="text-red-500">
                                                                Postal Code is Required
                                                            </p>
                                                        )}
                                                    </div>
                                                    <div className="mb-3">
                                                        <div className="mb-2 block">
                                                            <Label
                                                                htmlFor="base"
                                                                value="Country*"
                                                            />
                                                        </div>
                                                        <TextInput
                                                            type="text"
                                                            sizing="md"
                                                            placeholder="Country"
                                                            {...register('country', {
                                                                required: true,
                                                            })}
                                                        />
                                                        {errors?.country && (
                                                            <p className="text-red-500">
                                                                Country is Required
                                                            </p>
                                                        )}
                                                    </div>
                                                    <div className="mt-8">
                                                        <button
                                                            type="submit"
                                                            className="bg-[#626adf] hover:bg-[#42aff2] text-white text-base leading-[18px] font-semibold text-center rounded-lg px-7 py-3"
                                                        >
                                                            Add
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </>
                        </form>
                    </>
                </Modal.Body>
            </Modal>
        </>
    );
};
export default AddressModal;
