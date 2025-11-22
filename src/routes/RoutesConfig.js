import React from 'react';
import OutsideLayout from '../ui/layout/OutsideLayout.jsx';
import InsideLayout from '../ui/layout/InsideLayout.jsx';
import MyProfile from '../pages/Profile/MyProfile.jsx';

import Login from '../pages/Auth/Login.jsx';
import Registration from '../pages/Auth/Registration.jsx';
import Landing from '../pages/Landing/Landing.jsx';

import Forgetpassword from '../pages/AuthNew/Forgetpassword.jsx';
import ResetPassword from '../pages/AuthNew/ResetPassword.jsx';
import Faq from '../pages/FAQ/Faq.jsx';
import AccountSettings from '../pages/AccountSettings/AccountSettings.jsx';
import AboutUs from '../pages/AboutUs/AboutUs.jsx';
import Services from '../pages/Services/Services.jsx';
import Veterinary from '../pages/Services/Veterinary.jsx';
import Training from '../pages/Services/Training.jsx';
import Grooming from '../pages/Services/Grooming.jsx';
import Walking from '../pages/Services/Walking.jsx';
import Sitting from '../pages/Services/Sitting.jsx';
import Boarding from '../pages/Services/Boarding.jsx';
import ParaVet from '../pages/Services/ParaVet.jsx';
import Transportation from '../pages/Services/Transportation.jsx';
import PetMart from '../pages/Services/PetMart.jsx';
import PetBreeder from '../pages/Services/PetBreeder.jsx';
import Gallery from '../pages/Gallery/Gallery.jsx';
import PrivacyPolicy from '../pages/PrivacyPolicy/PrivacyPolicy.jsx';
import Register from '../pages/Register/Register.jsx';
import BlogPost from '../pages/Blogs/BlogPost.jsx';
import BlogsIndex from '../pages/Blogs/BlogsIndex.jsx';
import ContactUs from '../pages/ContactUs/ContactUs.jsx';
import AccountDeactivation from '../pages/AccountSettings/AccountDeactivation.jsx';

const allRoutes = [
    {
        path: '/',
        element: <OutsideLayout />,
        children: [{ index: true, element: <Landing /> }],
    },
    {
        path: '/about-us',
        element: <OutsideLayout />,
        children: [{ index: true, element: <AboutUs /> }],
    },
    {
        path: '/register-service-provider',
        element: <OutsideLayout />,
        children: [{ index: true, element: <Register /> }],
    },
    {
        path: '/services',
        element: <OutsideLayout />,
        children: [{ index: true, element: <Services /> }],
    },
    {
        path: '/service-veterinary',
        element: <OutsideLayout />,
        children: [{ index: true, element: <Veterinary /> }],
    },
    {
        path: '/service-training',
        element: <OutsideLayout />,
        children: [{ index: true, element: <Training /> }],
    },
    {
        path: '/service-grooming',
        element: <OutsideLayout />,
        children: [{ index: true, element: <Grooming /> }],
    },
    {
        path: '/service-walking',
        element: <OutsideLayout />,
        children: [{ index: true, element: <Walking /> }],
    },
    {
        path: '/service-sitting',
        element: <OutsideLayout />,
        children: [{ index: true, element: <Sitting /> }],
    },
    {
        path: '/service-boarding',
        element: <OutsideLayout />,
        children: [{ index: true, element: <Boarding /> }],
    },
    {
        path: '/service-paravet',
        element: <OutsideLayout />,
        children: [{ index: true, element: <ParaVet /> }],
    },
    {
        path: '/service-transportation',
        element: <OutsideLayout />,
        children: [{ index: true, element: <Transportation /> }],
    },
    {
        path: '/service-petmart',
        element: <OutsideLayout />,
        children: [{ index: true, element: <PetMart /> }],
    },
    {
        path: '/service-petbreeder',
        element: <OutsideLayout />,
        children: [{ index: true, element: <PetBreeder /> }],
    },
    {
        path: '/gallery',
        element: <OutsideLayout />,
        children: [{ index: true, element: <Gallery /> }],
    },
    {
        path: '/faq',
        element: <OutsideLayout />,
        children: [{ index: true, element: <Faq /> }],
    },
    {
        path: '/privacy-policy',
        element: <OutsideLayout />,
        children: [{ index: true, element: <PrivacyPolicy /> }],
    },
    {
        path: '/blogs',
        element: <OutsideLayout />,
        children: [{ index: true, element: <BlogsIndex /> }],
    },
    {
        path: '/dogs',
        element: <OutsideLayout />,
        children: [{ index: true, element: <BlogPost /> }],
    },
    {
        path: '/cats',
        element: <OutsideLayout />,
        children: [{ index: true, element: <BlogPost /> }],
    },
    {
        path: '/birds',
        element: <OutsideLayout />,
        children: [{ index: true, element: <BlogPost /> }],
    },
    {
        path: '/rabbits',
        element: <OutsideLayout />,
        children: [{ index: true, element: <BlogPost /> }],
    },
    {
        path: '/fish',
        element: <OutsideLayout />,
        children: [{ index: true, element: <BlogPost /> }],
    },
    {
        path: '/pet-nutrition',
        element: <OutsideLayout />,
        children: [{ index: true, element: <BlogPost /> }],
    },
    {
        path: '/pet-training',
        element: <OutsideLayout />,
        children: [{ index: true, element: <BlogPost /> }],
    },
    {
        path: '/contact-us',
        element: <OutsideLayout />,
        children: [{ index: true, element: <ContactUs /> }],
    },
    {
        path: '/account-deactivation',
        children: [{ index: true, element: <AccountDeactivation /> }],
    },
    {
        path: '/forgot-password',
        // element: <OutsideLayout />,
        children: [{ index: true, element: <Forgetpassword /> }],
    },
    {
        path: '/reset-password/:token',
        // element: <OutsideLayout />,
        children: [{ index: true, element: <ResetPassword /> }],
    },
    {
        path: '/login',
        children: [{ index: true, element: <Login /> }],
    },
    {
        path: '/signup',
        children: [{ index: true, element: <Registration /> }],
    },
    {
        path: '/profile',
        element: <InsideLayout />,
        children: [{ index: true, element: <AccountSettings /> }],
    },

    {
        path: '*',
        element: 'Outside page not found',
    },
];
export default allRoutes;
