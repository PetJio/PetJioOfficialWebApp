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
import Gallery from '../pages/Gallery/Gallery.jsx';
import ContactUs from '../pages/ContactUs/ContactUs.jsx';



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
    path: '/services',
    element: <OutsideLayout />,
    children: [{ index: true, element: <Services /> }],
  },
  {
    path: '/gallery',
    element: <OutsideLayout />,
    children: [{ index: true, element: <Gallery /> }],
  },

  {
    path: '/contact-us',
    element: <OutsideLayout />,
    children: [{ index: true, element: <ContactUs /> }],
  },

  {
    path: '/faq',
    element: <OutsideLayout />,
    children: [{ index: true, element: <Faq /> }],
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
    children: [{ index: true, element: <AccountSettings /> },],
  },

  {
    path: '*',
    element: 'Outside page not found',
  },
];
export default allRoutes;
