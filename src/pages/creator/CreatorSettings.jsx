
import { useState } from "react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import Sidebar from "../../components/dashboard/Sidebar";
import icon_profile from "../../assets/vite.svg"

function CreatorSettings() {

    const [activeTab, setActiveTab] = useState("account");

    const [notifications, setNotifications] = useState({
        email: true,
        campaigns: true,
        collaborations: true,
        payments: true,
        newsletter: false
    });

    const [privacy, setPrivacy] = useState({
        publicProfile: true,
        showEmail: false,
        showLocation: true,
        discoverable: true
    });

    const handleNotification = (key) => {
        setNotifications(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const handlePrivacy = (key) => {
        setPrivacy(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const handleSave = (e) => {
        e.preventDefault();
        alert("Settings saved successfully!");
    };

    return (
        <div className="dashboard-layout">

            <Sidebar role="creator" />

            <main className="dashboard-main">

                <DashboardHeader
                    role="creator"
                    userName="Kuldeep"
                />

                <section className="creator-settings-section">

                    <div className="creator-settings-container">

                        {/* Page Heading */}
                        <div className="creator-settings-heading creator-profile-heading">
                            <div>
                                <h2>Account Settings</h2>
                                <p>
                                    Manage your account, security and
                                    preferences in one place.
                                </p>
                            </div>
                        </div>

                        <div className="creator-settings-layout">

                            {/* Settings Sidebar */}
                            <div className="creator-settings-nav">

                                <h4>Settings</h4>

                                <button
                                    className={activeTab === "account" ? "active" : ""}
                                    onClick={() => setActiveTab("account")}
                                >
                                    <i className="fas fa-user-circle"></i>
                                    Account Information
                                </button>

                                <button
                                    className={activeTab === "security" ? "active" : ""}
                                    onClick={() => setActiveTab("security")}
                                >
                                    <i className="fas fa-shield-alt"></i>
                                    Security
                                </button>

                                <button
                                    className={activeTab === "notifications" ? "active" : ""}
                                    onClick={() => setActiveTab("notifications")}
                                >
                                    <i className="fas fa-bell"></i>
                                    Notifications
                                </button>

                                <button
                                    className={activeTab === "privacy" ? "active" : ""}
                                    onClick={() => setActiveTab("privacy")}
                                >
                                    <i className="fas fa-lock"></i>
                                    Privacy
                                </button>

                                <button
                                    className={activeTab === "danger" ? "active" : ""}
                                    onClick={() => setActiveTab("danger")}
                                >
                                    <i className="fas fa-trash-alt"></i>
                                    Delete Account
                                </button>

                            </div>

                            {/* Settings Content */}
                            <div className="creator-settings-content">

                                {/* ACCOUNT INFORMATION */}
                                {activeTab === "account" && (

                                    <form onSubmit={handleSave}>

                                        <div className="creator-settings-card">

                                            <div className="creator-settings-card-heading">
                                                <div>
                                                    <h3>Personal Information</h3>
                                                    <p>
                                                        Update your basic account details.
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="creator-settings-profile">

                                                <img
                                                    src={icon_profile}
                                                    alt="Creator profile"
                                                />

                                                <div>
                                                    <strong>Profile Picture</strong>
                                                    <p>
                                                        Upload a professional profile photo.
                                                    </p>

                                                    <label className="btn btn-outline">
                                                        Change Photo
                                                        <input
                                                            type="file"
                                                            accept="image/*"
                                                            hidden
                                                        />
                                                    </label>
                                                </div>

                                            </div>

                                            <div className="creator-settings-form-grid">

                                                <div className="ak-form-group">
                                                    <label className="ak-form-label">
                                                        Full Name
                                                    </label>
                                                    <input
                                                        className="ak-form-control"
                                                        type="text"
                                                        defaultValue="Kuldeep"
                                                    />
                                                </div>

                                                <div className="ak-form-group">
                                                    <label className="ak-form-label">
                                                        Username
                                                    </label>
                                                    <input
                                                        className="ak-form-control"
                                                        type="text"
                                                        defaultValue="kuldeep_creator"
                                                    />
                                                </div>

                                                <div className="ak-form-group">
                                                    <label className="ak-form-label">
                                                        Email Address
                                                    </label>
                                                    <input
                                                        className="ak-form-control"
                                                        type="email"
                                                        defaultValue="kuldeep@gmail.com"
                                                    />
                                                </div>

                                                <div className="ak-form-group">
                                                    <label className="ak-form-label">
                                                        Phone Number
                                                    </label>
                                                    <input
                                                        className="ak-form-control"
                                                        type="tel"
                                                        defaultValue="+91 98765 43210"
                                                    />
                                                </div>

                                                <div className="ak-form-group">
                                                    <label className="ak-form-label">
                                                        Location
                                                    </label>
                                                    <input
                                                        className="ak-form-control"
                                                        type="text"
                                                        defaultValue="Ludhiana, Punjab"
                                                    />
                                                </div>

                                                <div className="ak-form-group">
                                                    <label className="ak-form-label">
                                                        Category
                                                    </label>
                                                    <select
                                                        className="ak-form-control"
                                                        defaultValue="Lifestyle"
                                                    >
                                                        <option>Fashion</option>
                                                        <option>Beauty</option>
                                                        <option>Lifestyle</option>
                                                        <option>Technology</option>
                                                        <option>Fitness</option>
                                                        <option>Travel</option>
                                                        <option>Food</option>
                                                    </select>
                                                </div>

                                            </div>

                                        </div>

                                        <div className="creator-settings-actions">
                                            <button className="btn btn-primary">
                                                <i className="fas fa-save"></i>
                                                Save Changes
                                            </button>
                                        </div>

                                    </form>
                                )}

                                {/* SECURITY */}
                                {activeTab === "security" && (

                                    <form onSubmit={handleSave}>

                                        <div className="creator-settings-card">

                                            <div className="creator-settings-card-heading">
                                                <div>
                                                    <h3>Password & Security</h3>
                                                    <p>
                                                        Keep your account secure.
                                                    </p>
                                                </div>
                                                <i className="fas fa-shield-alt"></i>
                                            </div>

                                            <div className="creator-settings-form-grid">

                                                <div className="ak-form-group">
                                                    <label className="ak-form-label">
                                                        Current Password
                                                    </label>
                                                    <input
                                                        className="ak-form-control"
                                                        type="password"
                                                        placeholder="Enter current password"
                                                    />
                                                </div>

                                                <div className="ak-form-group">
                                                    <label className="ak-form-label">
                                                        New Password
                                                    </label>
                                                    <input
                                                        className="ak-form-control"
                                                        type="password"
                                                        placeholder="Enter new password"
                                                    />
                                                </div>

                                                <div className="ak-form-group">
                                                    <label className="ak-form-label">
                                                        Confirm New Password
                                                    </label>
                                                    <input
                                                        className="ak-form-control"
                                                        type="password"
                                                        placeholder="Confirm new password"
                                                    />
                                                </div>

                                            </div>

                                        </div>

                                        <div className="creator-settings-card creator-settings-security-option">

                                            <div>
                                                <h4>Two-Factor Authentication</h4>
                                                <p>
                                                    Add an extra layer of security
                                                    to your account.
                                                </p>
                                            </div>

                                            <span className="creator-settings-status">
                                                Not Enabled
                                            </span>

                                        </div>

                                        <div className="creator-settings-actions">
                                            <button className="btn btn-primary">
                                                Update Password
                                            </button>
                                        </div>

                                    </form>
                                )}

                                {/* NOTIFICATIONS */}
                                {activeTab === "notifications" && (

                                    <div className="creator-settings-card">

                                        <div className="creator-settings-card-heading">
                                            <div>
                                                <h3>Notification Preferences</h3>
                                                <p>
                                                    Choose which notifications
                                                    you want to receive.
                                                </p>
                                            </div>
                                        </div>

                                        {[
                                            ["email", "Email Notifications", "Receive important updates through email."],
                                            ["campaigns", "Campaign Updates", "Get notified about new campaign opportunities."],
                                            ["collaborations", "Collaboration Requests", "Receive new brand collaboration requests."],
                                            ["payments", "Payment Notifications", "Get updates about earnings and payments."],
                                            ["newsletter", "Aakivo Newsletter", "Receive news, tips and platform updates."]
                                        ].map(([key, title, description]) => (

                                            <div className="creator-settings-toggle-row" key={key}>
                                                <div>
                                                    <strong>{title}</strong>
                                                    <p>{description}</p>
                                                </div>

                                                <label className="creator-settings-switch">
                                                    <input
                                                        type="checkbox"
                                                        checked={notifications[key]}
                                                        onChange={() => handleNotification(key)}
                                                    />
                                                    <span></span>
                                                </label>
                                            </div>

                                        ))}

                                        <div className="creator-settings-actions">
                                            <button
                                                className="btn btn-primary"
                                                onClick={() => alert("Notification preferences saved!")}
                                            >
                                                Save Preferences
                                            </button>
                                        </div>

                                    </div>
                                )}

                                {/* PRIVACY */}
                                {activeTab === "privacy" && (

                                    <div className="creator-settings-card">

                                        <div className="creator-settings-card-heading">
                                            <div>
                                                <h3>Privacy Settings</h3>
                                                <p>
                                                    Control how brands discover
                                                    and view your profile.
                                                </p>
                                            </div>
                                        </div>

                                        {[
                                            ["publicProfile", "Public Creator Profile", "Allow brands to view your creator profile."],
                                            ["discoverable", "Profile Discoverability", "Show your profile in creator searches."],
                                            ["showEmail", "Show Email Address", "Display your email address on your public profile."],
                                            ["showLocation", "Show Location", "Display your city and location."]
                                        ].map(([key, title, description]) => (

                                            <div className="creator-settings-toggle-row" key={key}>
                                                <div>
                                                    <strong>{title}</strong>
                                                    <p>{description}</p>
                                                </div>

                                                <label className="creator-settings-switch">
                                                    <input
                                                        type="checkbox"
                                                        checked={privacy[key]}
                                                        onChange={() => handlePrivacy(key)}
                                                    />
                                                    <span></span>
                                                </label>
                                            </div>

                                        ))}

                                        <div className="creator-settings-actions">
                                            <button
                                                className="btn btn-primary"
                                                onClick={() => alert("Privacy preferences saved!")}
                                            >
                                                Save Privacy Settings
                                            </button>
                                        </div>

                                    </div>
                                )}

                                {/* DELETE ACCOUNT */}
                                {activeTab === "danger" && (

                                    <div className="creator-settings-card creator-settings-danger">

                                        <div className="creator-settings-card-heading">
                                            <div>
                                                <h3>Delete Your Account</h3>
                                                <p>
                                                    Manage the permanent removal
                                                    of your Aakivo account.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="creator-settings-danger-content">
                                            <i className="fas fa-exclamation-triangle"></i>

                                            <div>
                                                <strong>Warning: This action is permanent.</strong>
                                                <p>
                                                    Deleting your account may permanently
                                                    remove your profile, portfolio and
                                                    account information.
                                                </p>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            className="creator-settings-delete-btn"
                                            onClick={() => {
                                                if (window.confirm("Are you sure you want to delete your account?")) {
                                                    alert("Connect this action to your account deletion API.");
                                                }
                                            }}
                                        >
                                            Delete Account
                                        </button>

                                    </div>
                                )}

                            </div>

                        </div>

                    </div>

                </section>

            </main>

        </div>
    );
}

export default CreatorSettings;
