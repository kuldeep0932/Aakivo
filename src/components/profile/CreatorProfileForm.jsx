
import { useState } from "react";

function CreatorProfileForm() {

    const [currentStep, setCurrentStep] = useState(1);

    const [profileImage, setProfileImage] = useState(null);
    const [portfolioFiles, setPortfolioFiles] = useState([]);

    const [formData, setFormData] = useState({
        creatorName: "",
        username: "",
        location: "",
        category: "",
        instagram: "",
        youtube: "",
        facebook: "",
        followers: "",
        about: "",

        tiktok: "",
        otherSocial: "",

        portfolioTitle: "",
        portfolioDescription: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];

        if (file && file.size <= 2 * 1024 * 1024) {
            setProfileImage(URL.createObjectURL(file));
        } else if (file) {
            alert("Please select an image smaller than 2MB.");
            e.target.value = "";
        }
    };

    const handlePortfolioUpload = (e) => {
        const files = Array.from(e.target.files);

        const validFiles = files.filter((file) => {
            return file.size <= 10 * 1024 * 1024;
        });

        if (validFiles.length !== files.length) {
            alert("Each portfolio file must be smaller than 10MB.");
        }

        setPortfolioFiles((prev) => [...prev, ...validFiles]);
        e.target.value = "";
    };

    const removePortfolioFile = (index) => {
        setPortfolioFiles((prev) =>
            prev.filter((_, i) => i !== index)
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (currentStep < 3) {
            setCurrentStep((prev) => prev + 1);
        } else {
            console.log("Creator profile submitted:", {
                ...formData,
                profileImage,
                portfolioFiles
            });

            alert("Your creator profile has been completed!");
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep((prev) => prev - 1);
        }
    };

    const handleSkip = () => {
        if (currentStep < 3) {
            setCurrentStep((prev) => prev + 1);
        } else {
            console.log("Creator profile completed:", formData);
        }
    };

    return (
        <section className="creator-profile-section">
            <div className="container">

                <div className="creator-profile-card">

                    {/* Header */}
                    <div className="creator-profile-header">

                        <div>
                            <span className="creator-profile-badge">
                                CREATOR SETUP
                            </span>

                            <h2 className="section-heading">
                                Complete Your <span>Profile</span>
                            </h2>

                            <p className="section-subtitle">
                                Tell us more about yourself to get started on Aakivo.
                            </p>
                        </div>

                        {/* Progress Steps */}
                        <div className="creator-profile-steps">

                            <div className={`creator-step ${currentStep >= 1 ? "active" : ""}`}>
                                <span>1</span>
                                <p>Profile Info</p>
                            </div>

                            <div className={`creator-step-line ${currentStep >= 2 ? "active" : ""}`}></div>

                            <div className={`creator-step ${currentStep >= 2 ? "active" : ""}`}>
                                <span>2</span>
                                <p>Social Links</p>
                            </div>

                            <div className={`creator-step-line ${currentStep >= 3 ? "active" : ""}`}></div>

                            <div className={`creator-step ${currentStep >= 3 ? "active" : ""}`}>
                                <span>3</span>
                                <p>Portfolio</p>
                            </div>

                        </div>

                    </div>

                    {/* Form */}
                    <form
                        className="creator-profile-form"
                        onSubmit={handleSubmit}
                    >

                        {/* =================================
                            STEP 1 - PROFILE INFO
                        ================================= */}

                        {currentStep === 1 && (

                            <div className="creator-profile-grid">

                                {/* Profile Picture */}
                                <div className="ak-form-group creator-photo-field">

                                    <label className="ak-form-label">
                                        Profile Picture <span>*</span>
                                    </label>

                                    <label className="ak-form-upload">

                                        {profileImage ? (
                                            <img
                                                src={profileImage}
                                                alt="Profile preview"
                                            />
                                        ) : (
                                            <>
                                                <i className="fas fa-cloud-upload-alt"></i>
                                                <strong>Upload Photo</strong>
                                                <small>JPG, PNG (Max 2MB)</small>
                                            </>
                                        )}

                                        <input
                                            type="file"
                                            accept="image/png,image/jpeg"
                                            onChange={handleImageUpload}
                                            hidden
                                        />

                                    </label>

                                </div>

                                {/* Creator Name */}
                                <div className="ak-form-group creator-name-field">

                                    <label className="ak-form-label">
                                        Creator Name <span>*</span>
                                    </label>

                                    <div className="ak-form-control-wrap">
                                        <i className="fas fa-user ak-form-icon"></i>

                                        <input
                                            type="text"
                                            name="creatorName"
                                            value={formData.creatorName}
                                            onChange={handleChange}
                                            className="ak-form-control"
                                            placeholder="Enter your creator name"
                                            required
                                        />
                                    </div>

                                </div>

                                {/* Username */}
                                <div className="ak-form-group creator-username-field">

                                    <label className="ak-form-label">
                                        Username <span>*</span>
                                    </label>

                                    <div className="ak-form-control-wrap">
                                        <i className="fas fa-at ak-form-icon"></i>

                                        <input
                                            type="text"
                                            name="username"
                                            value={formData.username}
                                            onChange={handleChange}
                                            className="ak-form-control"
                                            placeholder="Choose a unique username"
                                            required
                                        />
                                    </div>

                                </div>

                                {/* Location */}
                                <div className="ak-form-group">

                                    <label className="ak-form-label">
                                        Location <span>*</span>
                                    </label>

                                    <div className="ak-form-control-wrap">
                                        <i className="fas fa-map-marker-alt ak-form-icon"></i>

                                        <select
                                            name="location"
                                            value={formData.location}
                                            onChange={handleChange}
                                            className="ak-form-control"
                                            required
                                        >
                                            <option value="" disabled>
                                                Select your location
                                            </option>
                                            <option value="Delhi">Delhi</option>
                                            <option value="Mumbai">Mumbai</option>
                                            <option value="Bangalore">Bangalore</option>
                                            <option value="Pune">Pune</option>
                                            <option value="Chandigarh">Chandigarh</option>
                                            <option value="Other">Other</option>
                                        </select>

                                        <i className="fas fa-chevron-down ak-form-select-icon"></i>
                                    </div>

                                </div>

                                {/* Category */}
                                <div className="ak-form-group">

                                    <label className="ak-form-label">
                                        Content Category <span>*</span>
                                    </label>

                                    <div className="ak-form-control-wrap">
                                        <i className="fas fa-th-large ak-form-icon"></i>

                                        <select
                                            name="category"
                                            value={formData.category}
                                            onChange={handleChange}
                                            className="ak-form-control"
                                            required
                                        >
                                            <option value="" disabled>
                                                Select your category
                                            </option>
                                            <option value="Fashion">Fashion & Lifestyle</option>
                                            <option value="Beauty">Beauty</option>
                                            <option value="Travel">Travel & Adventure</option>
                                            <option value="Fitness">Fitness & Wellness</option>
                                            <option value="Technology">Technology</option>
                                            <option value="Food">Food & Cooking</option>
                                            <option value="Education">Education</option>
                                            <option value="Entertainment">Entertainment</option>
                                            <option value="Other">Other</option>
                                        </select>

                                        <i className="fas fa-chevron-down ak-form-select-icon"></i>
                                    </div>

                                </div>

                                {/* Instagram */}
                                <div className="ak-form-group">

                                    <label className="ak-form-label">
                                        Instagram Link
                                    </label>

                                    <div className="ak-form-control-wrap">
                                        <i className="fab fa-instagram ak-form-icon"></i>

                                        <input
                                            type="url"
                                            name="instagram"
                                            value={formData.instagram}
                                            onChange={handleChange}
                                            className="ak-form-control"
                                            placeholder="Paste your Instagram link"
                                        />
                                    </div>

                                </div>

                                {/* YouTube */}
                                <div className="ak-form-group">

                                    <label className="ak-form-label">
                                        YouTube Link
                                    </label>

                                    <div className="ak-form-control-wrap">
                                        <i className="fab fa-youtube ak-form-icon"></i>

                                        <input
                                            type="url"
                                            name="youtube"
                                            value={formData.youtube}
                                            onChange={handleChange}
                                            className="ak-form-control"
                                            placeholder="Paste your YouTube link"
                                        />
                                    </div>

                                </div>

                                {/* Facebook */}
                                <div className="ak-form-group">

                                    <label className="ak-form-label">
                                        Facebook Link
                                    </label>

                                    <div className="ak-form-control-wrap">
                                        <i className="fab fa-facebook-f ak-form-icon"></i>

                                        <input
                                            type="url"
                                            name="facebook"
                                            value={formData.facebook}
                                            onChange={handleChange}
                                            className="ak-form-control"
                                            placeholder="Paste your Facebook link"
                                        />
                                    </div>

                                </div>

                                {/* Followers */}
                                <div className="ak-form-group">

                                    <label className="ak-form-label">
                                        Follower Count (Approx.)
                                    </label>

                                    <div className="ak-form-control-wrap">
                                        <i className="fas fa-users ak-form-icon"></i>

                                        <input
                                            type="text"
                                            name="followers"
                                            value={formData.followers}
                                            onChange={handleChange}
                                            className="ak-form-control"
                                            placeholder="e.g. 50K+"
                                        />
                                    </div>

                                </div>

                                {/* About */}
                                <div className="ak-form-group creator-about-field">

                                    <label className="ak-form-label">
                                        About You <span>*</span>
                                    </label>

                                    <div className="ak-form-control-wrap">
                                        <i className="fas fa-pen ak-form-icon"></i>

                                        <textarea
                                            name="about"
                                            value={formData.about}
                                            onChange={handleChange}
                                            className="ak-form-control ak-form-textarea"
                                            placeholder="Tell brands about yourself, your content and what you do..."
                                            required
                                        ></textarea>
                                    </div>

                                </div>

                            </div>

                        )}

                        {/* =================================
                            STEP 2 - SOCIAL LINKS
                        ================================= */}

                        {currentStep === 2 && (

                            <div className="creator-profile-grid">

                                <div className="creator-step-intro">
                                    <h3>Connect Your Social Accounts</h3>
                                    <p>
                                        Add your social media profiles so brands can
                                        discover your content and connect with you.
                                    </p>
                                </div>

                                {/* Instagram */}
                                <div className="ak-form-group">

                                    <label className="ak-form-label">
                                        Instagram Profile
                                    </label>

                                    <div className="ak-form-control-wrap">
                                        <i className="fab fa-instagram ak-form-icon"></i>

                                        <input
                                            type="url"
                                            name="instagram"
                                            value={formData.instagram}
                                            onChange={handleChange}
                                            className="ak-form-control"
                                            placeholder="https://instagram.com/username"
                                        />
                                    </div>

                                </div>

                                {/* YouTube */}
                                <div className="ak-form-group">

                                    <label className="ak-form-label">
                                        YouTube Channel
                                    </label>

                                    <div className="ak-form-control-wrap">
                                        <i className="fab fa-youtube ak-form-icon"></i>

                                        <input
                                            type="url"
                                            name="youtube"
                                            value={formData.youtube}
                                            onChange={handleChange}
                                            className="ak-form-control"
                                            placeholder="https://youtube.com/@username"
                                        />
                                    </div>

                                </div>

                                {/* Facebook */}
                                <div className="ak-form-group">

                                    <label className="ak-form-label">
                                        Facebook Profile
                                    </label>

                                    <div className="ak-form-control-wrap">
                                        <i className="fab fa-facebook-f ak-form-icon"></i>

                                        <input
                                            type="url"
                                            name="facebook"
                                            value={formData.facebook}
                                            onChange={handleChange}
                                            className="ak-form-control"
                                            placeholder="https://facebook.com/username"
                                        />
                                    </div>

                                </div>

                                {/* TikTok */}
                                <div className="ak-form-group">

                                    <label className="ak-form-label">
                                        TikTok Profile
                                    </label>

                                    <div className="ak-form-control-wrap">
                                        <i className="fab fa-tiktok ak-form-icon"></i>

                                        <input
                                            type="url"
                                            name="tiktok"
                                            value={formData.tiktok}
                                            onChange={handleChange}
                                            className="ak-form-control"
                                            placeholder="https://tiktok.com/@username"
                                        />
                                    </div>

                                </div>

                                {/* Other Social Media */}
                                <div className="ak-form-group">
                                    <label className="ak-form-label">
                                        Other Social Media Link
                                    </label>

                                    <div className="ak-form-control-wrap">
                                        <i className="fas fa-link ak-form-icon"></i>

                                        <input
                                            type="url"
                                            name="otherSocial"
                                            value={formData.otherSocial}
                                            onChange={handleChange}
                                            className="ak-form-control"
                                            placeholder="Paste another social media link"
                                        />
                                    </div>
                                </div>

                                {/* Followers */}
                                <div className="ak-form-group">
                                    <label className="ak-form-label">
                                        Total Followers (Approx.)
                                    </label>

                                    <div className="ak-form-control-wrap">
                                        <i className="fas fa-users ak-form-icon"></i>

                                        <input
                                            type="text"
                                            name="followers"
                                            value={formData.followers}
                                            onChange={handleChange}
                                            className="ak-form-control"
                                            placeholder="e.g. 50K+"
                                        />
                                    </div>
                                </div>

                            </div>

                        )}

                        {/* =================================
                            STEP 3 - PORTFOLIO
                        ================================= */}

                        {currentStep === 3 && (

                            <div className="creator-portfolio-step">

                                <div className="creator-step-intro">
                                    <h3>Showcase Your Best Work</h3>
                                    <p>
                                        Upload your content samples and let brands
                                        explore your creativity and previous work.
                                    </p>
                                </div>

                                {/* Portfolio Title */}
                                <div className="ak-form-group">

                                    <label className="ak-form-label">
                                        Portfolio Title
                                    </label>

                                    <div className="ak-form-control-wrap">
                                        <i className="fas fa-briefcase ak-form-icon"></i>

                                        <input
                                            type="text"
                                            name="portfolioTitle"
                                            value={formData.portfolioTitle}
                                            onChange={handleChange}
                                            className="ak-form-control"
                                            placeholder="e.g. My Content Creation Portfolio"
                                        />
                                    </div>

                                </div>

                                {/* Portfolio Description */}
                                <div className="ak-form-group">

                                    <label className="ak-form-label">
                                        Portfolio Description
                                    </label>

                                    <div className="ak-form-control-wrap">
                                        <i className="fas fa-pen ak-form-icon"></i>

                                        <textarea
                                            name="portfolioDescription"
                                            value={formData.portfolioDescription}
                                            onChange={handleChange}
                                            className="ak-form-control ak-form-textarea"
                                            placeholder="Describe your work, experience and previous collaborations..."
                                        ></textarea>
                                    </div>

                                </div>

                                {/* Portfolio Upload */}
                                <div className="ak-form-group creator-portfolio-upload">

                                    <label className="ak-form-label">
                                        Upload Portfolio <span>*</span>
                                    </label>

                                    <label className="ak-form-upload">

                                        <i className="fas fa-cloud-upload-alt"></i>

                                        <strong>Upload Your Work</strong>

                                        <small>
                                            Images or Videos (Max 10MB per file)
                                        </small>

                                        <input
                                            type="file"
                                            accept="image/*,video/*"
                                            multiple
                                            onChange={handlePortfolioUpload}
                                            hidden
                                        />

                                    </label>

                                    {/* Uploaded Files */}
                                    {portfolioFiles.length > 0 && (

                                        <div className="creator-portfolio-files">

                                            {portfolioFiles.map((file, index) => (

                                                <div
                                                    className="creator-portfolio-file"
                                                    key={`${file.name}-${index}`}
                                                >

                                                    <i className={
                                                        file.type.startsWith("video/")
                                                            ? "fas fa-video"
                                                            : "fas fa-image"
                                                    }></i>

                                                    <span>{file.name}</span>

                                                    <button
                                                        type="button"
                                                        onClick={() => removePortfolioFile(index)}
                                                        aria-label="Remove file"
                                                    >
                                                        <i className="fas fa-times"></i>
                                                    </button>

                                                </div>

                                            ))}

                                        </div>

                                    )}

                                </div>

                            </div>

                        )}

                        {/* Actions */}
                        <div className="ak-form-actions">

                            {currentStep > 1 && (
                                <button
                                    type="button"
                                    className="ak-form-btn ak-form-btn-outline"
                                    onClick={handleBack}
                                >
                                    <i className="fas fa-arrow-left"></i>
                                    Back
                                </button>
                            )}

                            <button
                                type="button"
                                className="ak-form-btn ak-form-btn-outline"
                                onClick={handleSkip}
                            >
                                Skip for Now
                            </button>

                            <button
                                type="submit"
                                className="ak-form-btn ak-form-btn-primary"
                            >
                                {currentStep === 3 ? "Complete Profile" : "Next Step"}

                                <i className="fas fa-arrow-right"></i>
                            </button>

                        </div>

                    </form>

                </div>
            </div>
        </section>
    );
}

export default CreatorProfileForm;
