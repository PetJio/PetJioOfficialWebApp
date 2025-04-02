import React, { useRef, useEffect, useState } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { logo, logoIcon } from '../../assets/images/images';

import DropdownMessage from '../../components/DropdownMessage';
import DropdownNotification from '../../components/DropdownNotification';
import DropdownUser from '../../components/DropdownUser';
import { BiMenu } from 'react-icons/bi';
import { FiAlignLeft } from 'react-icons/fi';
import { PiUserList } from 'react-icons/pi';
import { TiThMenu } from 'react-icons/ti';
import { IoMdArrowBack, IoMdArrowForward } from 'react-icons/io';

import { Button, Navbar } from 'flowbite-react';
import getCookie from '../../pages/Auth/getCookie';
import { useDispatch, useSelector } from 'react-redux';
import { refreshToken } from '../../reducers/AuthSlice';
import { getWallet } from '../../reducers/PlanSlice';
import { GiToken } from '../../assets/icons';

function Header(props: {
    sidebarOpen: string | boolean | undefined;
    setSidebarOpen: (arg0: boolean) => void;
}) {
    const location = useLocation();
    console.log('location', location?.pathname);

    const { walletData } = useSelector((state) => state?.plans);
    const [activeMenuItem, setActiveMenuItem] = useState(null);
    const nevigate = useNavigate();
    const handleMenuItemClick = (menuItem, flag = null) => {
        setActiveMenuItem(menuItem);
        console.log('nenuItem', menuItem);
    };
    const dispatch = useDispatch();
    const navigate = useNavigate();
    // useEffect(() => {
    //   const intervalId = setInterval(() => {
    //     const refreshTokenCookie = getCookie('refresh_token');
    //     console.log("refreshToken", refreshTokenCookie)

    //     dispatch(refreshToken({ refresh_token: refreshTokenCookie })).then((res) => {
    //       console.log("refreshtoken res", res)
    //       if (res?.payload?.response?.data?.status_code === 403) {
    //         navigate("/")
    //       }
    //     })
    //   },  5000);

    //   return () => clearInterval(intervalId);
    // }, [dispatch, navigate]);
    useEffect(() => {
        dispatch(getWallet());
    }, []);
    const handleBillingPage = () => {
        navigate('/billing');
    };

    return (
        <div className="z-10 sticky top-0 z-999 flex ml-0 rounded-lg lg:mb-6 bg-white">
            <div className="md:flex flex-grow items-center justify-between px-3 lg:px-6 py-3 shadow-2">
                <div className="flex items-center justify-center">
                    {/* Logo area start here */}
                    <div className="mr-0 text-center mb-0">
                        <Link to="/">
                            <img src={logo} className="my-0 w-6/12 inline-block lg:w-8/12" />
                        </Link>
                    </div>
                    {/* Logo area ends here */}

                    {/* Main menu start here */}
                    {/* <div className="menu_section pb-0">
                    <div className="main_menu">
                    <Navbar fluid rounded className="bg-transparent pt-0 pb-0">
                        <div className="flex md:order-2 text-black">
                        <Navbar.Toggle />
                        </div>
                        <Navbar.Collapse className="w-80 md:w-auto rounded-xl border border-gray-700 md:border-0 absolute right-6 top-16 z-10 bg-white md:bg-transparent md:static px-4 pb-2 md:px-0 md:pb-0 lg:bg-transparent">
                        <li>
                            <NavLink
                            className={
                                activeMenuItem === "item1"
                                ? "active"
                                : "text-black"
                            }
                            onClick={() => handleMenuItemClick("item1")}
                            to="/home"
                            >
                            Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                            className={
                                activeMenuItem === "item2"
                                ? "active"
                                : "text-black"
                            }
                            onClick={() => handleMenuItemClick("item2")}
                            to="/ai-tools"
                            >
                            AI Tools
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                            className={
                                activeMenuItem === "item3"
                                ? "active"
                                : "text-black"
                            }
                            onClick={() => handleMenuItemClick("item3")}
                            to="/my-projects"
                            >
                            My Projects
                            </NavLink>
                        </li>
                        </Navbar.Collapse>
                    </Navbar>
                    </div>
                </div> */}
                    {/* Main menu ends here */}
                </div>

                {/* <div className="hidden sm:block"> &nbsp;</div> */}

                <div className="flex items-center justify-center gap-3 2xsm:gap-7 mr-0 lg:mr-0">
                    <ul className="flex items-center gap-2 2xsm:gap-4 hidden md:block">
                        {/* <!-- Notification Menu Area --> */}
                        <DropdownNotification />
                        {/* <!-- Notification Menu Area --> */}
                    </ul>

                    <div className="flex gap-4 items-center mr-4">
                        <span className="flex items-center text-sm font-medium text-black">
                            <GiToken className="text-2xl mr-1 text-[#29adf9]" />{' '}
                            {walletData?.data?.length > 0 ? walletData?.data?.[0]?.balance : 0}
                        </span>
                        <span className="block text-base font-medium text-black">
                            <button
                                type="button"
                                // onClick={()=>setOpenPlanModal(true)}
                                onClick={() => handleBillingPage()}
                                className="bg-[#626adf] hover:bg-[#1a9bd9] text-sm rounded-md px-4 py-1.5 text-white"
                            >
                                Upgrade
                            </button>
                        </span>
                    </div>

                    {/* <!-- User Area --> */}
                    <DropdownUser />
                    {/* <!-- User Area --> */}
                </div>
            </div>
        </div>
    );
}

export default Header;
