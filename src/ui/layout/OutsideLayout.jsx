/* eslint-disable react/prop-types */
import { Navigate, Outlet } from 'react-router-dom';
import Header from './header';
import Footer from './footer';
import { Suspense } from 'react';
import ScrollToTop from '../../pages/ScrollToTop/ScrollToTop';

const OutsideLayout = ({ children }) => {
    return (
        <div className="container-fluid overflow-hidden p-0">
            <Header />
            <ScrollToTop />
            <div className="wrapper_section py-0">
                <div className="w-full">
                    <div className="w-full">
                        <Suspense fallback={'loading..'}>
                            <Outlet />
                        </Suspense>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};
export default OutsideLayout;
