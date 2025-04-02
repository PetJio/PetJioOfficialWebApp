import { Modal } from 'flowbite-react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getPlans, paymentInitiation, stripePaymentInitiation } from '../reducers/PlanSlice';
import PaymentModal from './PaymentModal';

const PlanModals = ({ openPlanModal, setOpenPlanModal, setCsecrateKey }) => {
    const { planListData } = useSelector((state) => state?.plans);
    const [planId, setPlanId] = useState();
    const [transactionId, setTransactionId] = useState();
    //   const [openPaymentModal, setOpenPaymentModal] = useState(false);
    //   const [cSecrateKey, setCsecrateKey] = useState();
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(getPlans());
    }, []);
    const paymentInitiate = (id) => {
        setPlanId(id);
        dispatch(paymentInitiation({ plan_id: id })).then((res) => {
            console.log('Res', res);
            if (res?.payload?.status_code === 201) {
                const stripePayment = dispatch(
                    stripePaymentInitiation({
                        plan_id: id,
                        transaction_id: res?.payload?.data?.id,
                    })
                );
                setTransactionId(res?.payload?.data?.id);

                stripePayment?.then((res) => {
                    console.log('Res2', res);
                    if (res?.payload?.status_code === 201) {
                        setCsecrateKey(res?.payload?.clientSecret);

                        // }, 2000);
                    }
                });
            }
        });
    };
    useEffect(() => {
        console.log(planId);
        console.log(transactionId);

        localStorage.setItem('planId', planId);
        localStorage.setItem('transactionId', transactionId);
    }, [planId, transactionId]);
    return (
        <>
            <Modal show={openPlanModal} onClose={() => setOpenPlanModal(false)} size="5xl">
                <Modal.Header className="border-0 absolute right-1 top-1">&nbsp;</Modal.Header>
                <Modal.Body>
                    <div>
                        {/* Choose your plan section start here */}
                        <div className="choose_your_plan_section pb-16">
                            <div className="container max-w-6xl mx-auto py-0 lg:py-4 px-0">
                                <div
                                    className="text-center"
                                    data-aos="fade-up"
                                    data-aos-duration="1500"
                                >
                                    <div className="lg:w-4/12 mx-auto text-center">
                                        <h2 className="text-2xl lg:text-4xl font-semibold text-black lg:pb-2 pt-6">
                                            Choose Tokens
                                        </h2>
                                    </div>
                                </div>
                                <div
                                    className="plan_tab_area"
                                    data-aos="zoom-in"
                                    data-aos-duration="1500"
                                >
                                    <div>
                                        <div>
                                            <div className="plan_list_area">
                                                <div className="flex-none md:flex justify-center gap-4">
                                                    {planListData?.data?.length > 0 &&
                                                        planListData?.data?.map((list) => {
                                                            // const features = JSON.parse(list?.features || "[]");

                                                            return (
                                                                <div
                                                                    key={list?.id}
                                                                    className="w-full md:w-5/12 lg:w-4/12 mx-0 md:mx-2 mb-4 lg:mb-0"
                                                                >
                                                                    <div
                                                                        className={`${
                                                                            list?.id === 2
                                                                                ? 'bg-[#AB54DB] text-white'
                                                                                : 'bg-white text-black'
                                                                        } py-10 px-10 rounded-2xl shadow-xl mt-0`}
                                                                    >
                                                                        {/* <div className="text-center mb-6">
                                      <img
                                        src={
                                          list?.id === 2
                                            ? EconomicIcon
                                            : staterIcon
                                        }
                                        alt="staterIcon"
                                        className="inline-block"
                                      />
                                    </div> */}
                                                                        <h2 className="text-center text-2xl lg:text-[22px] font-semibold pb-8 block">
                                                                            {list?.plan_name}
                                                                        </h2>
                                                                        <h3 className="text-center text-lg font-medium pb-0 block">
                                                                            <span className="text-center text-[50px] font-semibold pb-6 block">
                                                                                {list?.price}{' '}
                                                                                {list?.currency}
                                                                                <span
                                                                                    className={`text-center text-sm font-normal ${
                                                                                        list?.id ===
                                                                                        2
                                                                                            ? 'text-gray-200'
                                                                                            : 'text-[#ADADAD]'
                                                                                    }`}
                                                                                >
                                                                                    {/* / {list?.plan_interval} */}
                                                                                </span>
                                                                            </span>
                                                                        </h3>
                                                                        <p
                                                                            className={`text-sm font-normal text-center pb-6 px-8 ${
                                                                                list?.id === 2
                                                                                    ? 'text-gray-200'
                                                                                    : 'text-[#828282]'
                                                                            }`}
                                                                        >
                                                                            {/* {list?.description} */}
                                                                        </p>
                                                                        <div className="rounded-2xl p-0">
                                                                            <div className="text-center pt-4 pb-0">
                                                                                <button
                                                                                    type="button"
                                                                                    onClick={() =>
                                                                                        paymentInitiate(
                                                                                            list?.id
                                                                                        )
                                                                                    }
                                                                                    className={`border-2 inline rounded-lg text-sm lg:text-base font-medium px-6 lg:px-10 py-3 lg:py-2 bg-white hover:bg-[#AB54DB] border-[#AB54DB] text-[#AB54DB] hover:text-white`}
                                                                                >
                                                                                    Choose Plan
                                                                                </button>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            );
                                                        })}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Choose your plan section ends here */}
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
};
export default PlanModals;
