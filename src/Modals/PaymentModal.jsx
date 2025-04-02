import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { Modal } from 'flowbite-react';
import { useEffect, useState } from 'react';
import CheckoutForm from './CheckoutForm';

const PaymentModal = ({ openPaymentModal, setOpenPaymentModal, cSecrateKey }) => {
    const [stripePromise, setStripePromise] = useState(null);
    const [options, setOptions] = useState(null);
    const [errorMessage, setErrorMessage] = useState();
    const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISH_KEY;
    console.log('Stripe Publishable Key:', stripePublishableKey);
    useEffect(() => {
        const promise = loadStripe(stripePublishableKey);
        setStripePromise(promise);

        const stripe_options = {
            clientSecret: cSecrateKey,
        };
        setOptions(stripe_options);
    }, [cSecrateKey, stripePublishableKey]);

    return (
        <div className="payment_modal_section">
            <Modal
                show={openPaymentModal}
                onClose={() => setOpenPaymentModal(false)}
                size="2xl"
                className="pt-40 lg:pt-52"
            >
                <Modal.Header className="border-0">Make Payment</Modal.Header>
                <Modal.Body className="pt-0">
                    <Elements stripe={stripePromise} options={options}>
                        <CheckoutForm setErrorMessage={setErrorMessage} />
                    </Elements>
                </Modal.Body>
            </Modal>
        </div>
    );
};
export default PaymentModal;
