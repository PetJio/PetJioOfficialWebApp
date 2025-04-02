import React from 'react';

const PrivacyPolicy = () => {
    return (
        <div className="bg-white rounded-2xl py-10 lg:py-20 mb-4 max-w-6xl mx-auto px-4 lg:px-0">
            <div className="pb-0">
                <div className="pb-4">
                    <h2 className="text-3xl font-semibold pb-4">Privacy Policy</h2>
                    <p className="mb-2 text-gray-500 dark:text-gray-400">
                        At Petjio!, we value your trust and are committed to protecting your
                        privacy. This Privacy Policy outlines how we collect, use, and safeguard
                        your information when you interact with our website, services, and
                        community.
                    </p>
                </div>
                <div className="mb-4">
                    <h3 className="text-xl font-semibold pb-2">1. Information We Collect</h3>
                    <p className="mb-2 text-gray-500 dark:text-gray-400">
                        We may collect personal and non-personal information, including but not
                        limited to:
                    </p>
                    <ul className="pl-5">
                        <li className="mb-2 text-gray-500 dark:text-gray-400 list-disc">
                            Personal Details: Name, email address, phone number, and billing
                            information when you sign up for services.
                        </li>
                        <li className="mb-2 text-gray-500 dark:text-gray-400 list-disc">
                            Pet Information: Your pet’s name, breed, age, medical history, and
                            preferences for personalized care.
                        </li>
                        <li className="mb-2 text-gray-500 dark:text-gray-400 list-disc">
                            Usage Data: Information about how you navigate our website, including
                            cookies and analytics.
                        </li>
                    </ul>
                </div>
                <div className="mb-4">
                    <h3 className="text-xl font-semibold pb-2">2. How We Use Your Information</h3>
                    <p className="mb-2 text-gray-500 dark:text-gray-400">
                        We use your information to:
                    </p>
                    <ul className="pl-5">
                        <li className="mb-2 text-gray-500 dark:text-gray-400 list-disc">
                            Provide and improve our veterinary, grooming, training, and walking
                            services.
                        </li>
                        <li className="mb-2 text-gray-500 dark:text-gray-400 list-disc">
                            Personalize your experience and recommend relevant services.
                        </li>
                        <li className="mb-2 text-gray-500 dark:text-gray-400 list-disc">
                            Process payments securely.
                        </li>
                        <li className="mb-2 text-gray-500 dark:text-gray-400 list-disc">
                            Communicate updates, offers, and important service-related information.
                        </li>
                        <li className="mb-2 text-gray-500 dark:text-gray-400 list-disc">
                            Enhance website functionality and user experience.
                        </li>
                    </ul>
                </div>
                <div className="mb-4">
                    <h3 className="text-xl font-semibold pb-2">3. Sharing Your Information</h3>
                    <p className="mb-2 text-gray-500 dark:text-gray-400">
                        We never sell your information. However, we may share it with:
                    </p>
                    <ul className="pl-5">
                        <li className="mb-2 text-gray-500 dark:text-gray-400 list-disc">
                            Trusted Third-Party Service Providers: For payment processing, customer
                            support, and marketing (under strict confidentiality agreements).
                        </li>
                        <li className="mb-2 text-gray-500 dark:text-gray-400 list-disc">
                            Legal Authorities: If required by law to comply with legal processes or
                            protect our rights and safety.
                        </li>
                    </ul>
                </div>
                <div className="mb-4">
                    <h3 className="text-xl font-semibold pb-2">
                        4. Cookies & Tracking Technologies
                    </h3>
                    <p className="mb-2 text-gray-500 dark:text-gray-400">We use cookies to:</p>
                    <ul className="pl-5">
                        <li className="mb-2 text-gray-500 dark:text-gray-400 list-disc">
                            Improve website performance and security.
                        </li>
                        <li>Understand user behavior and enhance services.</li>
                        <li className="mb-2 text-gray-500 dark:text-gray-400 list-disc">
                            Offer personalized recommendations. You can manage your cookie
                            preferences through your browser settings.
                        </li>
                    </ul>
                </div>
                <div className="mb-4">
                    <h3 className="text-xl font-semibold pb-2">5. Protecting Your Data</h3>
                    <p className="mb-2 text-gray-500 dark:text-gray-400">
                        We implement industry-standard security measures to protect your personal
                        data from unauthorized access, loss, or misuse.
                    </p>
                </div>
                <div className="mb-4">
                    <h3 className="text-xl font-semibold pb-2">6. Your Choices & Rights</h3>
                    <p className="mb-2 text-gray-500 dark:text-gray-400">You have the right to:</p>
                    <ul className="pl-5">
                        <li className="mb-2 text-gray-500 dark:text-gray-400 list-disc">
                            Access, update, or delete your personal information.
                        </li>
                        <li className="mb-2 text-gray-500 dark:text-gray-400 list-disc">
                            Opt out of marketing emails at any time.
                        </li>
                        <li className="mb-2 text-gray-500 dark:text-gray-400 list-disc">
                            Request a copy of the data we have about you.
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
