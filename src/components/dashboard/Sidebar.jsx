
import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import logo from "../../assets/images/aakivo-logo.png";
// import { AuthContext } from "../../context/AuthContext";

function Sidebar({ role, isOpen }) {

    const navigate = useNavigate();

    // Get logged-in user information
    // const auth = useContext(AuthContext);

    // Use the supplied role or authenticated user's role
    // const userRole = role || auth?.user?.role || "creator";
    const userRole = role || "creator";
    
    // Creator Navigation
    const creatorMenu = [
        {
            title: "Dashboard",
            path: "/dashboard/creator",
            icon: "fas fa-th-large",
        },
        {
            title: "My Profile",
            path: "/dashboard/creator/profile",
            icon: "fas fa-user",
        },
        {
            title: "My Portfolio",
            path: "/dashboard/creator/portfolio",
            icon: "fas fa-images",
        },
        {
            title: "Services & Pricing",
            path: "/dashboard/creator/services",
            icon: "fas fa-tags",
        },
        {
            title: "Requests",
            path: "/dashboard/creator/requests",
            icon: "fas fa-envelope",
        },
        {
            title: "Collaborations",
            path: "/dashboard/creator/collaborations",
            icon: "fas fa-handshake",
        },
        {
            title: "Earnings",
            path: "/dashboard/creator/earnings",
            icon: "fas fa-wallet",
        },
    ];

    // Brand Navigation
    const brandMenu = [
        {
            title: "Dashboard",
            path: "/dashboard/brand",
            icon: "fas fa-th-large",
        },
        {
            title: "Company Profile",
            path: "/dashboard/brand/company-profile",
            icon: "fas fa-building",
        },
        {
            title: "Discover Creators",
            path: "/dashboard/brand/discover-creators",
            icon: "fas fa-users",
        },
        {
            title: "My Campaigns",
            path: "/dashboard/brand/campaigns",
            icon: "fas fa-bullhorn",
        },
        {
            title: "Requests",
            path: "/dashboard/brand/requests",
            icon: "fas fa-envelope",
        },
        {
            title: "Collaborations",
            path: "/dashboard/brand/collaborations",
            icon: "fas fa-handshake",
        },
        {
            title: "Payments",
            path: "/dashboard/brand/payments",
            icon: "fas fa-wallet",
        },
    ];

    const menuItems = userRole === "brand" ? brandMenu : creatorMenu;

    // Logout
    const handleLogout = () => {
        navigate("/login");
    };

    return (
        <aside className={`dashboard-sidebar sidebar ${isOpen ? "active" : ""}`}>

            {/* Logo */}
            <div className="dashboard-sidebar-logo">

                <NavLink to="/">
                    <img src={logo} alt="Aakivo Logo" />
                </NavLink>

                <span>
                    {userRole === "brand" ? "Brand Panel" : "Creator Panel"}
                </span>

            </div>

            {/* Navigation */}
            <nav className="dashboard-sidebar-nav">

                <p className="dashboard-sidebar-label">
                    MAIN MENU
                </p>

                <ul>
                    {menuItems.map((item) => (
                        <li key={item.path}>

                            <NavLink
                                to={item.path}
                                end={item.title === "Dashboard"}
                                className={({ isActive }) =>
                                    isActive
                                        ? "dashboard-sidebar-link active"
                                        : "dashboard-sidebar-link"
                                }
                            >

                                <i className={item.icon}></i>

                                <span>{item.title}</span>

                            </NavLink>

                        </li>
                    ))}
                </ul>

            </nav>

            {/* Bottom Navigation */}
            <div className="dashboard-sidebar-bottom">

                <NavLink
                    to={`/dashboard/${userRole}/settings`}
                    className={({ isActive }) =>
                        isActive
                            ? "dashboard-sidebar-link active"
                            : "dashboard-sidebar-link"
                    }
                >
                    <i className="fas fa-cog"></i>
                    <span>Settings</span>
                </NavLink>

                <button
                    type="button"
                    className="dashboard-sidebar-logout"
                    onClick={handleLogout}
                >
                    <i className="fas fa-sign-out-alt"></i>
                    <span>Logout</span>
                </button>

            </div>

        </aside>
    );
}

export default Sidebar;
