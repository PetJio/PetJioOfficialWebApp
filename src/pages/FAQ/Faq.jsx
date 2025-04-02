import React from 'react';

import { Accordion } from 'flowbite-react';
import { banner01 } from '../../assets/images/images';

const Faq = () => {
    return (
        <div className="bg-white rounded-2xl py-10 lg:py-20 mb-4 max-w-6xl mx-auto px-4 lg:px-0">
            <div className="pb-0">
                <div>
                    <div className="pb-4">
                        <h2 className="text-3xl font-semibold pb-4">
                            Because Every Pet Deserves The Best, And So Do You.
                        </h2>
                        <p className="mb-2 text-gray-500 dark:text-gray-400">
                            We understand that being a pet parent is rewarding, but it also involves
                            questions, concerns, and obligations. That's why we're here: to make
                            your trip easier, your pet's life better, and your heart lighter. We
                            ensure that your pet receives the best care possible while you enjoy
                            peace of mind.
                        </p>
                    </div>
                    <Accordion>
                        <Accordion.Panel>
                            <Accordion.Title>
                                My pet became anxious at the vet. How do you manage this?
                            </Accordion.Title>
                            <Accordion.Content>
                                <p className="mb-2 text-gray-500 dark:text-gray-400">
                                    We think that every vet appointment should be a relaxing
                                    experience rather than a stressful one. Our crew is educated in
                                    gentle handling, compassion, and positive reinforcement, so your
                                    pet will feel secure and cared for.
                                </p>
                            </Accordion.Content>
                        </Accordion.Panel>
                        <Accordion.Panel>
                            <Accordion.Title>
                                Is professional training truly important for my pet?
                            </Accordion.Title>
                            <Accordion.Content>
                                <p className="mb-2 text-gray-500 dark:text-gray-400">
                                    A well-trained pet is not just obedient; it is also happier,
                                    safer, and more confident. Our trainers focus on developing your
                                    relationship with your pet while instilling beneficial behaviors
                                    that will last a lifetime.
                                </p>
                            </Accordion.Content>
                        </Accordion.Panel>
                        <Accordion.Panel>
                            <Accordion.Title>
                                My pet despises getting groomed. How do you handle that?
                            </Accordion.Title>
                            <Accordion.Content>
                                <p className="mb-2 text-gray-500 dark:text-gray-400">
                                    Grooming is more than simply looking beautiful; it's also about
                                    feeling good. We use a stress-free approach, using relaxing
                                    techniques and additional care to make each grooming session a
                                    pleasant one.
                                </p>
                            </Accordion.Content>
                        </Accordion.Panel>
                        <Accordion.Panel>
                            <Accordion.Title>
                                I have a hectic schedule. Can I schedule pet walks at my
                                convenience?
                            </Accordion.Title>
                            <Accordion.Content>
                                <p className="mb-2 text-gray-500 dark:text-gray-400">
                                    Absolutely! We understand that life gets hectic, but your pet
                                    still needs attention and exercise. Our flexible schedule
                                    ensures that they get their regular walks, sociability, and
                                    fresh air, regardless of how hectic your day is.
                                </p>
                            </Accordion.Content>
                        </Accordion.Panel>
                        <Accordion.Panel>
                            <Accordion.Title>
                                Why should I prefer your services over others?
                            </Accordion.Title>
                            <Accordion.Content>
                                <p className="mb-2 text-gray-500 dark:text-gray-400">
                                    Because we are more than simply a service; we are a support
                                    system. We care for your pet as if they were our own, combining
                                    expertise with real affection to provide them with a safe,
                                    happy, and rewarding experience while keeping you stress-free.
                                </p>
                            </Accordion.Content>
                        </Accordion.Panel>
                    </Accordion>
                </div>
            </div>
        </div>
    );
};

export default Faq;
