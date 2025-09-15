import React from 'react';
import { NavLink } from 'react-router-dom';
import { MAIN_NAVIGATION, SERVICE_NAVIGATION } from '../../constants/routes';

const Navigation = ({ isOpen, onClose, onItemClick }) => {
    return (
        <nav className={`navigation ${isOpen ? 'open' : ''}`}>
            <ul className="main-nav">
                {MAIN_NAVIGATION.map((item) => (
                    <li key={item.path} className="nav-item">
                        <NavLink
                            to={item.path}
                            className="nav-link"
                            onClick={() => {
                                onItemClick?.(item);
                                onClose?.();
                            }}
                        >
                            {item.label}
                        </NavLink>
                    </li>
                ))}
            </ul>
            
            <div className="services-dropdown">
                <button className="services-toggle">
                    Services
                </button>
                <ul className="services-nav">
                    {SERVICE_NAVIGATION.map((service) => (
                        <li key={service.path} className="service-item">
                            <NavLink
                                to={service.path}
                                className="service-link"
                                onClick={() => {
                                    onItemClick?.(service);
                                    onClose?.();
                                }}
                            >
                                {service.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Navigation;