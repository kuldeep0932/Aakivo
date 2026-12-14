
import { useState } from "react";
import Sidebar from "../../components/dashboard/Sidebar";
import DashboardHeader from "../../components/dashboard/DashboardHeader";

function BrandCompanyProfile() {

    const [isEditing, setIsEditing] = useState(false);

    const [company, setCompany] = useState({
        name: "Aakivo",
        tagline: "Creating meaningful connections through creativity.",
        category: "Media & Entertainment",
        email: "hello@saanjhikalam.com",
        phone: "+91 98765 43210",
        website: "https://saanjhikalam.com",
        location: "Ludhiana, Punjab, India",
        founded: "2022",
        size: "1-10 Employees",
        description:
            "Aakivo is a creative brand focused on storytelling, literature and connecting with audiences through meaningful content. We collaborate with passionate creators to bring creative ideas to life.",
        instagram: "https://instagram.com/",
        facebook: "https://facebook.com/",
        linkedin: "https://linkedin.com/"
    });

    const [logo, setLogo] = useState(null);
    const [cover, setCover] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setCompany((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleImageChange = (e, type) => {
        const file = e.target.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            alert("Image size should be less than 2MB.");
            return;
        }

        const imageUrl = URL.createObjectURL(file);

        if (type === "logo") {
            setLogo(imageUrl);
        } else {
            setCover(imageUrl);
        }
    };

    const handleSave = (e) => {
        e.preventDefault();

        setIsEditing(false);

        alert("Company profile updated successfully!");
    };

    return (
        <div className="dashboard-layout">

            <Sidebar role="brand" />

            <main className="dashboard-main">

                <DashboardHeader
                    role="brand"
                    userName="Aakivo"
                />

                <section className="brand-company-profile-section">

                    <div className="brand-company-profile-container">

                        {/* Page Heading */}
                        <div className="brand-company-heading">

                            <div>
                                <h2>Company Profile</h2>
                                <p>
                                    Manage your company information and build
                                    trust with creators.
                                </p>
                            </div>

                            {!isEditing && (
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={() => setIsEditing(true)}
                                >
                                    <i className="fas fa-pen"></i>
                                    Edit Profile
                                </button>
                            )}

                        </div>

                        <form onSubmit={handleSave}>

                            {/* Profile Cover */}
                            <div className="brand-company-cover-card">

                                <div
                                    className="brand-company-cover"
                                    style={
                                        cover
                                            ? { backgroundImage: `url(${cover})` }
                                            : {}
                                    }
                                >

                                    {isEditing && (
                                        <label className="brand-cover-upload">
                                            <i className="fas fa-camera"></i>
                                            Change Cover
                                            <input
                                                type="file"
                                                accept="image/*"
                                                hidden
                                                onChange={(e) =>
                                                    handleImageChange(e, "cover")
                                                }
                                            />
                                        </label>
                                    )}

                                </div>

                                <div className="brand-company-identity">

                                    <div className="brand-company-logo">

                                        {logo ? (
                                            <img src={logo} alt="Company logo" />
                                        ) : (
                                            <span>AK</span>
                                        )}

                                        {isEditing && (
                                            <label className="brand-logo-upload">
                                                <i className="fas fa-camera"></i>
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    hidden
                                                    onChange={(e) =>
                                                        handleImageChange(e, "logo")
                                                    }
                                                />
                                            </label>
                                        )}

                                    </div>

                                    <div className="brand-company-identity-info">

                                        <h3>{company.name}</h3>

                                        <p>
                                            <i className="fas fa-map-marker-alt"></i>
                                            {company.location}
                                        </p>

                                        <span className="brand-company-verified">
                                            <i className="fas fa-check-circle"></i>
                                            Brand Account
                                        </span>

                                    </div>

                                    <div className="brand-company-member">
                                        <i className="fas fa-building"></i>
                                        Company Profile
                                    </div>

                                </div>

                            </div>

                            {/* Company Overview */}
                            <div className="brand-company-content-grid">

                                <div className="brand-company-main">

                                    {/* Basic Information */}
                                    <div className="brand-company-card">

                                        <div className="brand-company-card-heading creator-profile-heading ">
                                            <div>
                                                <h3>
                                                    <i className="fas fa-building"></i>
                                                    Company Overview
                                                </h3>
                                                <p>
                                                    Basic information about your business.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="brand-company-fields">

                                            <div className="brand-company-field">
                                                <label>Company Name</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={company.name}
                                                    onChange={handleChange}
                                                    disabled={!isEditing}
                                                    required
                                                />
                                            </div>

                                            <div className="brand-company-field">
                                                <label>Industry / Category</label>
                                                <select
                                                    name="category"
                                                    value={company.category}
                                                    onChange={handleChange}
                                                    disabled={!isEditing}
                                                >
                                                    <option>Media & Entertainment</option>
                                                    <option>Fashion & Lifestyle</option>
                                                    <option>Beauty & Skincare</option>
                                                    <option>Technology</option>
                                                    <option>Food & Beverage</option>
                                                    <option>Education</option>
                                                    <option>Health & Fitness</option>
                                                    <option>Travel & Tourism</option>
                                                    <option>Other</option>
                                                </select>
                                            </div>

                                            <div className="brand-company-field full">
                                                <label>Company Tagline</label>
                                                <input
                                                    type="text"
                                                    name="tagline"
                                                    value={company.tagline}
                                                    onChange={handleChange}
                                                    disabled={!isEditing}
                                                />
                                            </div>

                                            <div className="brand-company-field full">
                                                <label>About Company</label>
                                                <textarea
                                                    name="description"
                                                    value={company.description}
                                                    onChange={handleChange}
                                                    disabled={!isEditing}
                                                    rows="5"
                                                />
                                            </div>

                                        </div>

                                    </div>

                                    {/* Business Information */}
                                    <div className="brand-company-card">

                                        <div className="brand-company-card-heading">
                                            <div>
                                                <h3>
                                                    <i className="fas fa-briefcase"></i>
                                                    Business Information
                                                </h3>
                                                <p>
                                                    Additional details about your company.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="brand-company-fields">

                                            <div className="brand-company-field">
                                                <label>Founded Year</label>
                                                <input
                                                    type="text"
                                                    name="founded"
                                                    value={company.founded}
                                                    onChange={handleChange}
                                                    disabled={!isEditing}
                                                />
                                            </div>

                                            <div className="brand-company-field">
                                                <label>Company Size</label>
                                                <select
                                                    name="size"
                                                    value={company.size}
                                                    onChange={handleChange}
                                                    disabled={!isEditing}
                                                >
                                                    <option>1-10 Employees</option>
                                                    <option>11-50 Employees</option>
                                                    <option>51-200 Employees</option>
                                                    <option>201-500 Employees</option>
                                                    <option>500+ Employees</option>
                                                </select>
                                            </div>

                                            <div className="brand-company-field full">
                                                <label>Business Location</label>
                                                <input
                                                    type="text"
                                                    name="location"
                                                    value={company.location}
                                                    onChange={handleChange}
                                                    disabled={!isEditing}
                                                />
                                            </div>

                                        </div>

                                    </div>

                                    {/* Contact Information */}
                                    <div className="brand-company-card">

                                        <div className="brand-company-card-heading">
                                            <div>
                                                <h3>
                                                    <i className="fas fa-address-book"></i>
                                                    Contact Information
                                                </h3>
                                                <p>
                                                    How creators and partners can reach you.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="brand-company-fields">

                                            <div className="brand-company-field">
                                                <label>Email Address</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={company.email}
                                                    onChange={handleChange}
                                                    disabled={!isEditing}
                                                    required
                                                />
                                            </div>

                                            <div className="brand-company-field">
                                                <label>Phone Number</label>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    value={company.phone}
                                                    onChange={handleChange}
                                                    disabled={!isEditing}
                                                />
                                            </div>

                                            <div className="brand-company-field full">
                                                <label>Website</label>
                                                <input
                                                    type="url"
                                                    name="website"
                                                    value={company.website}
                                                    onChange={handleChange}
                                                    disabled={!isEditing}
                                                />
                                            </div>

                                        </div>

                                    </div>

                                </div>

                                {/* Right Sidebar */}
                                <aside className="brand-company-aside">

                                    {/* Profile Completion */}
                                    <div className="brand-company-card brand-company-completion">

                                        <div className="brand-company-card-heading">
                                            <div>
                                                <h3>Profile Overview</h3>
                                                <p>Your brand presence on Aakivo.</p>
                                            </div>
                                        </div>

                                        <div className="brand-company-completion-icon">
                                            <i className="fas fa-chart-pie"></i>
                                        </div>

                                        <h2>85%</h2>
                                        <span>Profile completion</span>

                                        <div className="brand-company-progress">
                                            <div style={{ width: "85%" }}></div>
                                        </div>

                                        <p>
                                            Complete your profile to help creators
                                            understand your brand better.
                                        </p>

                                    </div>

                                    {/* Social Media */}
                                    <div className="brand-company-card">

                                        <div className="brand-company-card-heading">
                                            <div>
                                                <h3>Social Media</h3>
                                                <p>Connect with your audience.</p>
                                            </div>
                                        </div>

                                        <div className="brand-company-social-list">

                                            <div className="brand-company-social-item">
                                                <i className="fab fa-instagram instagram"></i>
                                                <div>
                                                    <strong>Instagram</strong>
                                                    <input
                                                        type="url"
                                                        name="instagram"
                                                        value={company.instagram}
                                                        onChange={handleChange}
                                                        disabled={!isEditing}
                                                    />
                                                </div>
                                            </div>

                                            <div className="brand-company-social-item">
                                                <i className="fab fa-facebook-f facebook"></i>
                                                <div>
                                                    <strong>Facebook</strong>
                                                    <input
                                                        type="url"
                                                        name="facebook"
                                                        value={company.facebook}
                                                        onChange={handleChange}
                                                        disabled={!isEditing}
                                                    />
                                                </div>
                                            </div>

                                            <div className="brand-company-social-item">
                                                <i className="fab fa-linkedin-in linkedin"></i>
                                                <div>
                                                    <strong>LinkedIn</strong>
                                                    <input
                                                        type="url"
                                                        name="linkedin"
                                                        value={company.linkedin}
                                                        onChange={handleChange}
                                                        disabled={!isEditing}
                                                    />
                                                </div>
                                            </div>

                                        </div>

                                    </div>

                                    {/* Help Card */}
                                    <div className="brand-company-help-card">
                                        <div>
                                            <i className="fas fa-lightbulb"></i>
                                        </div>

                                        <h3>Build Brand Trust</h3>

                                        <p>
                                            A complete company profile helps creators
                                            understand your business and collaborate
                                            with confidence.
                                        </p>

                                    </div>

                                </aside>

                            </div>

                            {/* Save Actions */}
                            {isEditing && (
                                <div className="brand-company-save-actions">

                                    <button
                                        type="button"
                                        className="btn btn-outline"
                                        onClick={() => setIsEditing(false)}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        <i className="fas fa-save"></i>
                                        Save Changes
                                    </button>

                                </div>
                            )}

                        </form>

                    </div>

                </section>

            </main>

        </div>
    );
}

export default BrandCompanyProfile;