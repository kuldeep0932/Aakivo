
import { useState } from "react";
import Sidebar from "../../components/dashboard/Sidebar";
import DashboardHeader from "../../components/dashboard/DashboardHeader";

function CreatorProfile() {

    const [isEditing, setIsEditing] = useState(false);

    const [profile, setProfile] = useState({
        name: "Kuldeep",
        username: "@kuldeepcreator",
        category: "Lifestyle & Fashion",
        location: "Ludhiana, Punjab, India",
        email: "kuldeep@example.com",
        phone: "+91 98765 43210",
        bio: "I'm a passionate content creator who loves creating engaging content around lifestyle, fashion and everyday experiences. I enjoy collaborating with brands and helping them connect with their audience.",
        website: "www.kuldeepcreator.com"
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setProfile((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSave = (e) => {
        e.preventDefault();
        setIsEditing(false);
    };

    const socialAccounts = [
        {
            name: "Instagram",
            username: "@kuldeepcreator",
            followers: "25.4K",
            icon: "fab fa-instagram",
            color: "instagram"
        },
        {
            name: "YouTube",
            username: "Kuldeep Creator",
            followers: "12.8K",
            icon: "fab fa-youtube",
            color: "youtube"
        },
        {
            name: "Facebook",
            username: "Kuldeep Official",
            followers: "8.2K",
            icon: "fab fa-facebook",
            color: "facebook"
        }
    ];

    const audienceStats = [
        {
            title: "Total Followers",
            value: "46.4K",
            icon: "fas fa-users"
        },
        {
            title: "Engagement Rate",
            value: "4.8%",
            icon: "fas fa-chart-line"
        },
        {
            title: "Average Reach",
            value: "18.5K",
            icon: "fas fa-eye"
        }
    ];

    return (

        <div className="dashboard-layout">

            <Sidebar role="creator" />

            <main className="dashboard-main">
                <DashboardHeader
                    role="creator"
                    userName="Kuldeep"
                />

                <div className="creator-profile-page">

                    {/* Page Heading */}
                    <div className="creator-profile-heading">

                        <div>
                            <h2>My Profile</h2>
                            <p>
                                Manage your creator identity and showcase your work to brands.
                            </p>
                        </div>

                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={() => setIsEditing(!isEditing)}
                        >
                            <i className={`fas ${isEditing ? "fa-times" : "fa-pen"}`}></i>
                            {isEditing ? "Cancel Editing" : "Edit Profile"}
                        </button>

                    </div>


                    {/* Profile Overview */}
                    <section className="creator-profile-overview">

                        <div className="creator-profile-main">

                            <div className="creator-profile-avatar">
                                K
                                <span className="creator-profile-verified">
                                    <i className="fas fa-check"></i>
                                </span>
                            </div>

                            <div className="creator-profile-info">

                                <div className="creator-profile-name">
                                    <h3>{profile.name}</h3>
                                    <span className="creator-profile-status">
                                        <i className="fas fa-check-circle"></i>
                                        Verified Creator
                                    </span>
                                </div>

                                <p className="creator-profile-username">
                                    {profile.username}
                                </p>

                                <div className="creator-profile-meta">
                                    <span>
                                        <i className="fas fa-tag"></i>
                                        {profile.category}
                                    </span>

                                    <span>
                                        <i className="fas fa-map-marker-alt"></i>
                                        {profile.location}
                                    </span>
                                </div>

                            </div>

                        </div>

                        <div className="creator-profile-overview-action">

                            <span>
                                <i className="fas fa-globe"></i>
                                Public Profile
                            </span>

                            <p>Visible to brands on Aakivo</p>

                        </div>

                    </section>


                    {/* Profile Completion */}
                    <section className="creator-profile-completion">

                        <div className="creator-profile-completion-top">

                            <div>
                                <h3>Profile Completion</h3>
                                <p>Complete your profile to attract more brands.</p>
                            </div>

                            <strong>85%</strong>

                        </div>

                        <div className="creator-profile-progress">
                            <div className="creator-profile-progress-fill"></div>
                        </div>

                        <div className="creator-profile-completion-bottom">
                            <span>
                                <i className="fas fa-check-circle"></i>
                                Basic Information
                            </span>

                            <span>
                                <i className="fas fa-check-circle"></i>
                                Social Accounts
                            </span>

                            <span>
                                <i className="fas fa-check-circle"></i>
                                Profile Bio
                            </span>

                            <span className="incomplete">
                                <i className="far fa-circle"></i>
                                Add Portfolio
                            </span>
                        </div>

                    </section>


                    {/* Audience Overview */}
                    <section className="creator-profile-section h-fix">

                        <div className="creator-profile-section-heading">
                            <div>
                                <h3>Audience Overview</h3>
                                <p>Your combined social media performance.</p>
                            </div>
                        </div>

                        <div className="creator-profile-audience-grid">

                            {audienceStats.map((stat) => (

                                <div className="creator-profile-audience-card" key={stat.title}>

                                    <div className="creator-profile-audience-icon">
                                        <i className={stat.icon}></i>
                                    </div>

                                    <div>
                                        <p>{stat.title}</p>
                                        <h4>{stat.value}</h4>
                                    </div>

                                </div>

                            ))}

                        </div>

                    </section>


                    {/* Profile Details */}
                    <form onSubmit={handleSave}>

                        <section className="creator-profile-section h-fix">

                            <div className="creator-profile-section-heading">

                                <div>
                                    <h3>About Me</h3>
                                    <p>Introduce yourself to potential brand partners.</p>
                                </div>

                            </div>

                            {isEditing ? (

                                <textarea
                                    className="creator-profile-bio-input"
                                    name="bio"
                                    value={profile.bio}
                                    onChange={handleChange}
                                    rows="5"
                                />

                            ) : (

                                <p className="creator-profile-bio">
                                    {profile.bio}
                                </p>

                            )}

                        </section>


                        {/* Personal Information */}
                        <section className="creator-profile-section h-fix">

                            <div className="creator-profile-section-heading">

                                <div>
                                    <h3>Personal Information</h3>
                                    <p>Your basic contact and creator information.</p>
                                </div>

                            </div>

                            <div className="creator-profile-details-grid">

                                <div className="creator-profile-field">
                                    <label>Full Name</label>

                                    {isEditing ? (
                                        <input
                                            name="name"
                                            value={profile.name}
                                            onChange={handleChange}
                                        />
                                    ) : (
                                        <p>{profile.name}</p>
                                    )}
                                </div>

                                <div className="creator-profile-field">
                                    <label>Creator Username</label>
                                    <p>{profile.username}</p>
                                </div>

                                <div className="creator-profile-field">
                                    <label>Email Address</label>

                                    {isEditing ? (
                                        <input
                                            type="email"
                                            name="email"
                                            value={profile.email}
                                            onChange={handleChange}
                                        />
                                    ) : (
                                        <p>{profile.email}</p>
                                    )}
                                </div>

                                <div className="creator-profile-field">
                                    <label>Phone Number</label>

                                    {isEditing ? (
                                        <input
                                            name="phone"
                                            value={profile.phone}
                                            onChange={handleChange}
                                        />
                                    ) : (
                                        <p>{profile.phone}</p>
                                    )}
                                </div>

                                <div className="creator-profile-field">
                                    <label>Creator Category</label>

                                    {isEditing ? (
                                        <input
                                            name="category"
                                            value={profile.category}
                                            onChange={handleChange}
                                        />
                                    ) : (
                                        <p>{profile.category}</p>
                                    )}
                                </div>

                                <div className="creator-profile-field">
                                    <label>Location</label>

                                    {isEditing ? (
                                        <input
                                            name="location"
                                            value={profile.location}
                                            onChange={handleChange}
                                        />
                                    ) : (
                                        <p>{profile.location}</p>
                                    )}
                                </div>

                                <div className="creator-profile-field creator-profile-full-field">
                                    <label>Website</label>

                                    {isEditing ? (
                                        <input
                                            name="website"
                                            value={profile.website}
                                            onChange={handleChange}
                                        />
                                    ) : (
                                        <p>{profile.website}</p>
                                    )}
                                </div>

                            </div>

                            {isEditing && (
                                <div className="creator-profile-save-action">
                                    <button type="submit" className="btn btn-primary">
                                        <i className="fas fa-save"></i>
                                        Save Changes
                                    </button>
                                </div>
                            )}

                        </section>

                    </form>


                    {/* Social Media Accounts */}
                    <section className="creator-profile-section h-fix">

                        <div className="creator-profile-section-heading">

                            <div>
                                <h3>Social Media Accounts</h3>
                                <p>Your connected social media platforms.</p>
                            </div>

                            <button type="button" className="btn btn-outline">
                                <i className="fas fa-plus"></i>
                                Connect Account
                            </button>

                        </div>

                        <div className="creator-profile-social-list">

                            {socialAccounts.map((account) => (

                                <div className="creator-profile-social-item" key={account.name}>

                                    <div className={`creator-profile-social-icon ${account.color}`}>
                                        <i className={account.icon}></i>
                                    </div>

                                    <div className="creator-profile-social-info">
                                        <h4>{account.name}</h4>
                                        <p>{account.username}</p>
                                    </div>

                                    <div className="creator-profile-social-followers">
                                        <strong>{account.followers}</strong>
                                        <span>Followers</span>
                                    </div>

                                    <span className="creator-profile-connected">
                                        <i className="fas fa-check-circle"></i>
                                        Connected
                                    </span>

                                </div>

                            ))}

                        </div>

                    </section>

                </div>
            </main>
        </div>
    );
}

export default CreatorProfile;
