import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../reducers/AuthSlice';
import { ROUTES } from '../../constants/routes';

const UserMenu = ({ onClose }) => {
    const dispatch = useDispatch();
    const { user, isAuthenticated } = useSelector((state) => state.auth);

    const handleLogout = () => {
        dispatch(logout());
        onClose?.();
    };

    if (!isAuthenticated) {
        return (
            <div className="user-menu guest-menu">
                <button 
                    className="login-btn"
                    onClick={() => {
                        // Open login modal
                        onClose?.();
                    }}
                >
                    Login
                </button>
                <button 
                    className="signup-btn"
                    onClick={() => {
                        // Open signup modal
                        onClose?.();
                    }}
                >
                    Sign Up
                </button>
            </div>
        );
    }

    return (
        <div className="user-menu authenticated-menu">
            <div className="user-info">
                <div className="user-avatar">
                    {user?.avatar ? (
                        <img src={user.avatar} alt={user.name} />
                    ) : (
                        <div className="avatar-placeholder">
                            {user?.name?.charAt(0) || user?.email?.charAt(0) || 'U'}
                        </div>
                    )}
                </div>
                <div className="user-details">
                    <span className="user-name">{user?.name || 'User'}</span>
                    <span className="user-email">{user?.email}</span>
                </div>
            </div>
            
            <div className="menu-items">
                <Link 
                    to={ROUTES.PROFILE}
                    className="menu-item"
                    onClick={onClose}
                >
                    Profile
                </Link>
                <Link 
                    to={ROUTES.ACCOUNT_SETTINGS}
                    className="menu-item"
                    onClick={onClose}
                >
                    Settings
                </Link>
                <button 
                    className="menu-item logout-item"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>
        </div>
    );
};

export default UserMenu;