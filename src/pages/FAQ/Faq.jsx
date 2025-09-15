import React from 'react';
import { Accordion } from 'flowbite-react';
import { FaQuestionCircle, FaHeart, FaPaw } from 'react-icons/fa';

const Faq = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#58B9D0]/5 via-white to-[#ff59d8]/5 py-20 lg:py-32">
            {/* Hero Section */}
            <div className="max-w-6xl mx-auto px-4 lg:px-8 mb-16">
                <div className="text-center mb-12">
                    <div className="mt-8 inline-block px-6 py-3 bg-gradient-to-r from-[#FD912F]/10 to-[#58B9D0]/10 rounded-full mb-6 border border-[#FD912F]/20">
                        <p className="text-[#FD912F] font-bold text-lg lg:text-xl">
                            FREQUENTLY ASKED QUESTIONS
                        </p>
                    </div>
                    <h1 className="text-4xl lg:text-6xl font-bold text-[#003041] leading-tight mb-6">
                        Because Every Pet Deserves The{" "}
                        <span className="bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] bg-clip-text text-transparent">
                            Best
                        </span>
                        , And So Do You.
                    </h1>
                    <p className="text-[#636363] text-lg lg:text-xl max-w-4xl mx-auto leading-relaxed">
                        We understand that being a pet parent is rewarding, but it also involves
                        questions, concerns, and obligations. That's why we're here: to make
                        your trip easier, your pet's life better, and your heart lighter. We
                        ensure that your pet receives the best care possible while you enjoy
                        peace of mind.
                    </p>
                </div>
            </div>

            {/* FAQ Content */}
            <div className="max-w-6xl mx-auto px-4 lg:px-8">
                <div className="bg-white rounded-3xl shadow-2xl border border-[#58B9D0]/10 overflow-hidden">
                    <div className="p-8 lg:p-12">
                        <div className="space-y-6">
                            {/* FAQ Item 1 */}
                            <div className="group bg-gradient-to-br from-[#58B9D0]/5 to-[#ff59d8]/5 rounded-2xl border border-[#58B9D0]/20 hover:border-[#58B9D0] transition-all duration-300 hover:shadow-xl">
                                <Accordion className="border-none">
                                    <Accordion.Panel>
                                        <Accordion.Title className="text-[#003041] font-bold text-lg lg:text-xl hover:text-[#58B9D0] transition-colors duration-300 bg-transparent border-none focus:ring-0">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-gradient-to-br from-[#58B9D0] to-[#ff59d8] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                                    <FaHeart className="text-white text-xl" />
                                                </div>
                                                My pet became anxious at the vet. How do you manage this?
                                            </div>
                                        </Accordion.Title>
                                        <Accordion.Content className="bg-white/80 rounded-xl border-none">
                                            <div className="p-6">
                                                <p className="text-[#636363] text-lg leading-relaxed">
                                                    We think that every vet appointment should be a relaxing
                                                    experience rather than a stressful one. Our crew is educated in
                                                    gentle handling, compassion, and positive reinforcement, so your
                                                    pet will feel secure and cared for.
                                                </p>
                                            </div>
                                        </Accordion.Content>
                                    </Accordion.Panel>
                                </Accordion>
                            </div>

                            {/* FAQ Item 2 */}
                            <div className="group bg-gradient-to-br from-[#FD912F]/5 to-[#58B9D0]/5 rounded-2xl border border-[#FD912F]/20 hover:border-[#FD912F] transition-all duration-300 hover:shadow-xl">
                                <Accordion className="border-none">
                                    <Accordion.Panel>
                                        <Accordion.Title className="text-[#003041] font-bold text-lg lg:text-xl hover:text-[#FD912F] transition-colors duration-300 bg-transparent border-none focus:ring-0">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-gradient-to-br from-[#FD912F] to-[#58B9D0] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                                    <FaPaw className="text-white text-xl" />
                                                </div>
                                                Is professional training truly important for my pet?
                                            </div>
                                        </Accordion.Title>
                                        <Accordion.Content className="bg-white/80 rounded-xl border-none">
                                            <div className="p-6">
                                                <p className="text-[#636363] text-lg leading-relaxed">
                                                    A well-trained pet is not just obedient; it is also happier,
                                                    safer, and more confident. Our trainers focus on developing your
                                                    relationship with your pet while instilling beneficial behaviors
                                                    that will last a lifetime.
                                                </p>
                                            </div>
                                        </Accordion.Content>
                                    </Accordion.Panel>
                                </Accordion>
                            </div>

                            {/* FAQ Item 3 */}
                            <div className="group bg-gradient-to-br from-[#ff59d8]/5 to-[#FD912F]/5 rounded-2xl border border-[#ff59d8]/20 hover:border-[#ff59d8] transition-all duration-300 hover:shadow-xl">
                                <Accordion className="border-none">
                                    <Accordion.Panel>
                                        <Accordion.Title className="text-[#003041] font-bold text-lg lg:text-xl hover:text-[#ff59d8] transition-colors duration-300 bg-transparent border-none focus:ring-0">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-gradient-to-br from-[#ff59d8] to-[#FD912F] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                                    <span className="text-white text-xl font-bold">✨</span>
                                                </div>
                                                My pet despises getting groomed. How do you handle that?
                                            </div>
                                        </Accordion.Title>
                                        <Accordion.Content className="bg-white/80 rounded-xl border-none">
                                            <div className="p-6">
                                                <p className="text-[#636363] text-lg leading-relaxed">
                                                    Grooming is more than simply looking beautiful; it's also about
                                                    feeling good. We use a stress-free approach, using relaxing
                                                    techniques and additional care to make each grooming session a
                                                    pleasant one.
                                                </p>
                                            </div>
                                        </Accordion.Content>
                                    </Accordion.Panel>
                                </Accordion>
                            </div>

                            {/* FAQ Item 4 */}
                            <div className="group bg-gradient-to-br from-[#3F892E]/5 to-[#58B9D0]/5 rounded-2xl border border-[#3F892E]/20 hover:border-[#3F892E] transition-all duration-300 hover:shadow-xl">
                                <Accordion className="border-none">
                                    <Accordion.Panel>
                                        <Accordion.Title className="text-[#003041] font-bold text-lg lg:text-xl hover:text-[#3F892E] transition-colors duration-300 bg-transparent border-none focus:ring-0">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-gradient-to-br from-[#3F892E] to-[#58B9D0] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                                    <span className="text-white text-xl font-bold">🕒</span>
                                                </div>
                                                I have a hectic schedule. Can I schedule pet walks at my convenience?
                                            </div>
                                        </Accordion.Title>
                                        <Accordion.Content className="bg-white/80 rounded-xl border-none">
                                            <div className="p-6">
                                                <p className="text-[#636363] text-lg leading-relaxed">
                                                    Absolutely! We understand that life gets hectic, but your pet
                                                    still needs attention and exercise. Our flexible schedule
                                                    ensures that they get their regular walks, sociability, and
                                                    fresh air, regardless of how hectic your day is.
                                                </p>
                                            </div>
                                        </Accordion.Content>
                                    </Accordion.Panel>
                                </Accordion>
                            </div>

                            {/* FAQ Item 5 */}
                            <div className="group bg-gradient-to-br from-[#9747FF]/5 to-[#ff59d8]/5 rounded-2xl border border-[#9747FF]/20 hover:border-[#9747FF] transition-all duration-300 hover:shadow-xl">
                                <Accordion className="border-none">
                                    <Accordion.Panel>
                                        <Accordion.Title className="text-[#003041] font-bold text-lg lg:text-xl hover:text-[#9747FF] transition-colors duration-300 bg-transparent border-none focus:ring-0">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-gradient-to-br from-[#9747FF] to-[#ff59d8] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                                    <FaQuestionCircle className="text-white text-xl" />
                                                </div>
                                                Why should I prefer your services over others?
                                            </div>
                                        </Accordion.Title>
                                        <Accordion.Content className="bg-white/80 rounded-xl border-none">
                                            <div className="p-6">
                                                <p className="text-[#636363] text-lg leading-relaxed">
                                                    Because we are more than simply a service; we are a support
                                                    system. We care for your pet as if they were our own, combining
                                                    expertise with real affection to provide them with a safe,
                                                    happy, and rewarding experience while keeping you stress-free.
                                                </p>
                                            </div>
                                        </Accordion.Content>
                                    </Accordion.Panel>
                                </Accordion>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom CTA Section */}
            <div className="max-w-6xl mx-auto px-4 lg:px-8 mt-16">
                <div className="bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] rounded-3xl p-8 lg:p-12 text-center text-white shadow-2xl">
                    <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                        Still Have Questions?
                    </h3>
                    <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                        We're here to help! Our dedicated team is always ready to answer any questions about our services and how we can best care for your beloved pet.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a 
                            href="mailto:register@petjio.in"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#58B9D0] font-bold text-lg rounded-full hover:bg-gray-50 transform hover:scale-105 transition-all duration-300 shadow-xl"
                        >
                            <span>📧</span>
                            Contact Us
                        </a>
                        <a 
                            href="tel:+918892088888"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-white/20 backdrop-blur-sm text-white font-bold text-lg rounded-full border-2 border-white/30 hover:bg-white/30 transform hover:scale-105 transition-all duration-300"
                        >
                            📞 Call Us
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Faq;
