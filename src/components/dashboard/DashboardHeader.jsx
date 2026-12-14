
import { useState } from "react";
import { Link } from "react-router-dom";
import "../../Dashboard.css"

function DashboardHeader({
    role = "creator",
    userName = "Kuldeep",
    profileImage = "",
    isSidebarOpen, onToggleSidebar
}) {

    const [searchQuery, setSearchQuery] = useState("");
    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfile, setShowProfile] = useState(false);

    const userRole = role === "brand" ? "Brand" : "Creator";

    const initials = userName
        .split(" ")
        .map((name) => name[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    const profilePath = role === "brand"
        ? "/dashboard/brand/profile"
        : "/dashboard/creator/profile";

    const settingsPath = `/dashboard/${role}/settings`;

    const notifications = [
        {
            id: 1,
            icon: "fas fa-handshake",
            title: "New Collaboration Request",
            message: "You have received a new collaboration request.",
            time: "5 minutes ago",
            type: "purple"
        },
        {
            id: 2,
            icon: "fas fa-user-check",
            title: "Profile Update",
            message: "Your profile information has been updated.",
            time: "1 hour ago",
            type: "blue"
        },
        {
            id: 3,
            icon: "fas fa-wallet",
            title: "Payment Received",
            message: "Your recent payment has been processed.",
            time: "Yesterday",
            type: "green"
        }
    ];

    const closeDropdowns = () => {
        setShowNotifications(false);
        setShowProfile(false);
    };

    return (
        <header className="dashboard-header">

            {/* Left Section */}
            <div className="dashboard-header-left">

                {/* <div className="dashboard-header-welcome">

                    <h2>
                        Welcome Back, <span>{userName}!</span>
                    </h2>

                    <p>
                        Here's what's happening with your {userRole.toLowerCase()} account today.
                    </p>

                </div> */}
                {/* Search */}



                <div className="dashboard-header-search">

                    <i className="fas fa-search"></i>

                    <input
                        type="text"
                        placeholder="Search anything..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />

                </div>

            </div>

            {/* Right Section */}
            <div className="dashboard-header-right">


                {/* Notifications */}
                <div className="dashboard-header-action">

                    
                    <button
                        type="button"
                        className={`dashboard-header-notification ${showNotifications ? "active" : ""}`}
                        onClick={() => {
                            setShowNotifications(!showNotifications);
                            setShowProfile(false);
                        }}
                        aria-label="Notifications"
                        aria-expanded={showNotifications}
                    >

                        <i className="far fa-bell"></i>

                        <span className="notification-dot"></span>

                    </button>

                    {showNotifications && (

                        <div className="dashboard-notification-dropdown">

                            <div className="dashboard-dropdown-header">

                                <div>
                                    <h4>Notifications</h4>
                                    <p>You have 3 new notifications</p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setShowNotifications(false)}
                                >
                                    <i className="fas fa-times"></i>
                                </button>

                            </div>

                            <div className="dashboard-notification-list">

                                {notifications.map((notification) => (

                                    <div
                                        className="dashboard-notification-item"
                                        key={notification.id}
                                    >

                                        <div className={`dashboard-notification-icon ${notification.type}`}>
                                            <i className={notification.icon}></i>
                                        </div>

                                        <div className="dashboard-notification-content">

                                            <h5>{notification.title}</h5>

                                            <p>{notification.message}</p>

                                            <span>{notification.time}</span>

                                        </div>

                                    </div>

                                ))}

                            </div>

                            <Link
                                to={`/${role}/notifications`}
                                className="dashboard-notification-footer"
                                onClick={closeDropdowns}
                            >
                                View All Notifications
                                <i className="fas fa-arrow-right"></i>
                            </Link>

                        </div>

                    )}

                </div>

                {/* User Profile */}
                <div className="dashboard-header-action">
                    <button onClick={onToggleSidebar} className={`toggel_btn dashboard-header-notification ${isSidebarOpen ? "active" : ""}`}>
                        <i className="fa-solid fa-bars-staggered"></i>
                        {/* {isSidebarOpen ? "OFF" : "ON"} */}
                    </button>
                    <button
                        type="button"
                        className={`dashboard-header-profile ${showProfile ? "active" : ""}`}
                        onClick={() => {
                            setShowProfile(!showProfile);
                            setShowNotifications(false);
                        }}
                        aria-expanded={showProfile}
                    >

                        <div className="dashboard-header-avatar">

                            {profileImage ? (
                                <img src={profileImage} alt={userName} />
                            ) : (
                                <span>{initials}</span>
                            )}

                        </div>

                        <div className="dashboard-header-user-info">

                            <h4>{userName}</h4>

                            <p>{userRole}</p>

                        </div>

                        <i className="fas fa-chevron-down dashboard-header-dropdown"></i>

                    </button>

                    {showProfile && (

                        <div className="dashboard-profile-dropdown">

                            <div className="dashboard-profile-dropdown-top">

                                <div className="dashboard-header-avatar">

                                    {profileImage ? (
                                        <img src={profileImage} alt={userName} />
                                    ) : (
                                        <span>{initials}</span>
                                    )}

                                </div>

                                <div>
                                    <h4>{userName}</h4>
                                    <p>{userRole} Account</p>
                                </div>

                            </div>

                            <div className="dashboard-profile-menu">

                                <Link
                                    to={profilePath}
                                    onClick={closeDropdowns}
                                >
                                    <i className="far fa-user"></i>
                                    My Profile
                                </Link>

                                <Link
                                    to={settingsPath}
                                    onClick={closeDropdowns}
                                >
                                    <i className="fas fa-cog"></i>
                                    Account Settings
                                </Link>

                                <Link
                                    to="/"
                                    onClick={closeDropdowns}
                                >
                                    <i className="fas fa-globe"></i>
                                    Visit Website
                                </Link>

                            </div>

                            <div className="dashboard-profile-logout">

                                <Link
                                    to="/login"
                                    onClick={closeDropdowns}
                                >
                                    <i className="fas fa-sign-out-alt"></i>
                                    Logout
                                </Link>

                            </div>

                        </div>

                    )}

                </div>

            </div>

        </header>
    );
}

export default DashboardHeader;
