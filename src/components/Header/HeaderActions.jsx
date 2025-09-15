import React from 'react';
import PropTypes from 'prop-types';

const HeaderActions = ({ onJoin }) => (
    <div className="header-section mr-0 lg:mr-0 flex items-center justify-end mt-[5px] lg:mt-0 w-[170px] lg:w-auto">
        <div className="w-full lg:w-auto mr-2 lg:mr-0">
            <button
                onClick={onJoin}
                className="group relative h-[34px] lg:h-[52px] bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] text-white font-semibold text-xs lg:text-base rounded-full px-3 lg:px-6 py-0 lg:py-2 hover:shadow-2xl hover:shadow-[#58B9D0]/30 transform hover:scale-105 transition-all duration-300 ml-2 lg:ml-0 overflow-hidden"
            >
                <span className="relative ">Register Now</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#ff59d8] to-[#58B9D0] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
            </button>
        </div>
    </div>
);

HeaderActions.propTypes = {
    onJoin: PropTypes.func.isRequired,
};

export default HeaderActions;
