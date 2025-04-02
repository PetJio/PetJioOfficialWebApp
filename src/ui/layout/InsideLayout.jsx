import { useEffect, useState } from 'react';
import { Suspense } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Header from '../layout/header';
import Sidebar from '../layout/Sidebar';
import HeaderIner from '../layout/HeaderIner';
import Footer from './footer';
import { getProfile } from '../../reducers/AuthSlice';
import { useDispatch } from 'react-redux';
import ScrollToTop from '../../pages/ScrollToTop/ScrollToTop';

const InsideLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(getProfile());
    }, []);

    const token = localStorage.getItem('seneriToken');
    const parseToken = token ? JSON.parse(token)?.token : null;
    const nevigate = useNavigate();
    useEffect(() => {
        if (parseToken === null || parseToken === null) {
            nevigate('/');
        }
    }, []);
    return (
        <div className="bg-[#f5f8ff]">
            <div>
                {/* <!-- ===== Page Wrapper Start ===== --> */}
                <div className="flex h-screen overflow-hidden">
                    {/* <!-- ===== Sidebar Start ===== --> */}
                    {/* <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} /> */}
                    {/* <!-- ===== Sidebar End ===== --> */}

                    {/* <!-- ===== Content Area Start ===== --> */}
                    <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden bg-gray-100">
                        {/* <!-- ===== Header Start ===== --> */}
                        <HeaderIner sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
                        {/* <!-- ===== Header End ===== --> */}

                        <ScrollToTop />

                        {/* <!-- ===== Main Content Start ===== --> */}
                        <main>
                            {/* <div className="mx-auto max-w-screen-2xl p-4 md:p-6 lg:py-10 lg:px-0">
                <Outlet />
              </div> */}
                            <div className="mx-auto p-4 md:p-6 2xl:py-5">
                                <Outlet />
                            </div>
                        </main>
                        {/* <!-- ===== Main Content End ===== --> */}
                        <Footer />
                    </div>
                    {/* <!-- ===== Content Area End ===== --> */}
                </div>
                {/* <!-- ===== Page Wrapper End ===== --> */}
            </div>
        </div>
    );
};

export default InsideLayout;
