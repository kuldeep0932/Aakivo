import { useState } from "react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import Sidebar from "../../components/dashboard/Sidebar";
import { NavLink } from "react-router-dom";

function CreateCampaign() {

    const [selectedPlatforms, setSelectedPlatforms] = useState([]);
    const [selectedDeliverables, setSelectedDeliverables] = useState([]);
    const [campaignImage, setCampaignImage] = useState(null);
    const [campaignStatus, setCampaignStatus] = useState("");

    const [campaignData, setCampaignData] = useState({
        title: "",
        category: "",
        description: "",
        objective: "",
        targetAudience: "",
        location: "",
        minFollowers: "",
        maxFollowers: "",
        budget: "",
        startDate: "",
        deadline: "",
        creatorCount: "",
        requirements: ""
    });

    const platforms = [
        { name: "Instagram", icon: "fab fa-instagram" },
        { name: "YouTube", icon: "fab fa-youtube" },
        { name: "Facebook", icon: "fab fa-facebook-f" }
    ];

    const deliverables = [
        "Instagram Reel",
        "Instagram Story",
        "Instagram Post",
        "YouTube Video",
        "YouTube Shorts",
        "Facebook Post",
        "Facebook Video",
        "Product Review",
        "Brand Mention"
    ];

    const updateField = (e) => {
        const { name, value } = e.target;

        setCampaignData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const togglePlatform = (platform) => {
        setSelectedPlatforms((previous) =>
            previous.includes(platform)
                ? previous.filter((item) => item !== platform)
                : [...previous, platform]
        );
    };

    const toggleDeliverable = (item) => {
        setSelectedDeliverables((previous) =>
            previous.includes(item)
                ? previous.filter((value) => value !== item)
                : [...previous, item]
        );
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            alert("Please select an image smaller than 5MB.");
            return;
        }

        setCampaignImage(URL.createObjectURL(file));
    };

    const handleSubmit = (e, status) => {
        e.preventDefault();

        if (selectedPlatforms.length === 0) {
            alert("Please select at least one platform.");
            return;
        }

        if (selectedDeliverables.length === 0) {
            alert("Please select at least one deliverable.");
            return;
        }

        const campaign = {
            ...campaignData,
            platforms: selectedPlatforms,
            deliverables: selectedDeliverables,
            image: campaignImage,
            status
        };

        console.log("Campaign Details:", campaign);

        setCampaignStatus(status);

        alert(
            status === "Published"
                ? "Your campaign has been published successfully!"
                : "Your campaign has been saved as a draft!"
        );
    };

    return (
        <div className="dashboard-layout">

            <Sidebar role="brand" />

            <main className="dashboard-main">

                <DashboardHeader
                    role="brand"
                    userName="Saanjhi Kalam"
                />

                <section className="brand-create-campaign-section">

                    <div className="brand-create-campaign-container">

                        {/* Page Heading */}

                        <div className="brand-create-campaign-heading creator-profile-heading">

                            <div>

                                <h2>Create Campaign</h2>

                                <p>
                                    Share your campaign details and find the
                                    perfect creators to promote your brand.
                                </p>
                            </div>

                            <NavLink
                                to={"/dashboard/brand/campaigns"}
                                className={'btn btn-outline'}
                            >
                                <i className="fas fa-arrow-left"></i>
                                Back to Campaigns
                            </NavLink>

                        </div>


                        {/* Campaign Form */}

                        <form
                            className="brand-create-campaign-form"
                            onSubmit={(e) => handleSubmit(e, "Published")}
                        >

                            {/* Campaign Information */}

                            <div className="brand-create-campaign-card">

                                <div className="brand-create-campaign-card-heading">

                                    <div className="brand-create-campaign-card-icon">
                                        <i className="fas fa-bullhorn"></i>
                                    </div>

                                    <div>
                                        <h3>Campaign Information</h3>
                                        <p>
                                            Start with the basic details of your campaign.
                                        </p>
                                    </div>

                                </div>


                                <div className="brand-create-campaign-grid">

                                    <div className="brand-campaign-form-group full">
                                        <label htmlFor="campaignTitle">
                                            Campaign Title <span>*</span>
                                        </label>

                                        <input
                                            type="text"
                                            id="campaignTitle"
                                            name="title"
                                            placeholder="e.g. Summer Fashion Collection Promotion"
                                            value={campaignData.title}
                                            onChange={updateField}
                                            required
                                        />
                                    </div>


                                    <div className="brand-campaign-form-group">
                                        <label htmlFor="campaignCategory">
                                            Campaign Category <span>*</span>
                                        </label>

                                        <select
                                            id="campaignCategory"
                                            name="category"
                                            value={campaignData.category}
                                            onChange={updateField}
                                            required
                                        >
                                            <option value="">Select Category</option>
                                            <option>Fashion & Lifestyle</option>
                                            <option>Beauty & Skincare</option>
                                            <option>Technology</option>
                                            <option>Health & Fitness</option>
                                            <option>Food & Beverage</option>
                                            <option>Travel</option>
                                            <option>Education</option>
                                            <option>Entertainment</option>
                                            <option>Home & Decor</option>
                                            <option>Other</option>
                                        </select>
                                    </div>


                                    <div className="brand-campaign-form-group">
                                        <label htmlFor="campaignObjective">
                                            Campaign Objective <span>*</span>
                                        </label>

                                        <select
                                            id="campaignObjective"
                                            name="objective"
                                            value={campaignData.objective}
                                            onChange={updateField}
                                            required
                                        >
                                            <option value="">Select Objective</option>
                                            <option>Brand Awareness</option>
                                            <option>Product Promotion</option>
                                            <option>Increase Sales</option>
                                            <option>Website Traffic</option>
                                            <option>App Downloads</option>
                                            <option>Product Launch</option>
                                            <option>Engagement</option>
                                        </select>
                                    </div>


                                    <div className="brand-campaign-form-group full">
                                        <label htmlFor="campaignDescription">
                                            Campaign Description <span>*</span>
                                        </label>

                                        <textarea
                                            id="campaignDescription"
                                            name="description"
                                            rows="5"
                                            placeholder="Describe your campaign, brand, product and what you want creators to promote..."
                                            value={campaignData.description}
                                            onChange={updateField}
                                            required
                                        ></textarea>
                                    </div>

                                </div>

                            </div>


                            {/* Platforms and Deliverables */}

                            <div className="brand-create-campaign-card">

                                <div className="brand-create-campaign-card-heading">

                                    <div className="brand-create-campaign-card-icon">
                                        <i className="fas fa-share-alt"></i>
                                    </div>

                                    <div>
                                        <h3>Platforms & Deliverables</h3>
                                        <p>
                                            Choose where your campaign will be promoted.
                                        </p>
                                    </div>

                                </div>


                                <div className="brand-campaign-form-group">

                                    <label>
                                        Select Social Media Platforms <span>*</span>
                                    </label>

                                    <div className="brand-campaign-platforms">

                                        {platforms.map((platform) => (

                                            <button
                                                type="button"
                                                key={platform.name}
                                                className={`brand-campaign-platform-option ${selectedPlatforms.includes(platform.name)
                                                        ? "active"
                                                        : ""
                                                    }`}
                                                onClick={() =>
                                                    togglePlatform(platform.name)
                                                }
                                            >
                                                <i className={platform.icon}></i>
                                                <span>{platform.name}</span>

                                                {selectedPlatforms.includes(platform.name) && (
                                                    <i className="fas fa-check-circle"></i>
                                                )}
                                            </button>

                                        ))}

                                    </div>

                                </div>


                                <div className="brand-campaign-form-group">

                                    <label>
                                        Required Deliverables <span>*</span>
                                    </label>

                                    <div className="brand-campaign-deliverables">

                                        {deliverables.map((item) => (

                                            <label
                                                className={`brand-campaign-deliverable ${selectedDeliverables.includes(item)
                                                        ? "active"
                                                        : ""
                                                    }`}
                                                key={item}
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={selectedDeliverables.includes(item)}
                                                    onChange={() => toggleDeliverable(item)}
                                                />

                                                <span>{item}</span>

                                            </label>

                                        ))}

                                    </div>

                                </div>

                            </div>


                            {/* Target Audience */}

                            <div className="brand-create-campaign-card">

                                <div className="brand-create-campaign-card-heading">

                                    <div className="brand-create-campaign-card-icon">
                                        <i className="fas fa-users"></i>
                                    </div>

                                    <div>
                                        <h3>Target Audience & Creators</h3>
                                        <p>
                                            Define the audience and creator profile you want to reach.
                                        </p>
                                    </div>

                                </div>


                                <div className="brand-create-campaign-grid">

                                    <div className="brand-campaign-form-group">
                                        <label htmlFor="targetAudience">
                                            Target Audience
                                        </label>

                                        <select
                                            id="targetAudience"
                                            name="targetAudience"
                                            value={campaignData.targetAudience}
                                            onChange={updateField}
                                        >
                                            <option value="">Select Audience</option>
                                            <option>Teenagers</option>
                                            <option>Young Adults</option>
                                            <option>Adults</option>
                                            <option>Parents</option>
                                            <option>Professionals</option>
                                            <option>General Audience</option>
                                        </select>
                                    </div>


                                    <div className="brand-campaign-form-group">
                                        <label htmlFor="campaignLocation">
                                            Target Location
                                        </label>

                                        <input
                                            type="text"
                                            id="campaignLocation"
                                            name="location"
                                            placeholder="e.g. India, Punjab, Mumbai"
                                            value={campaignData.location}
                                            onChange={updateField}
                                        />
                                    </div>


                                    <div className="brand-campaign-form-group">
                                        <label htmlFor="minFollowers">
                                            Minimum Followers
                                        </label>

                                        <select
                                            id="minFollowers"
                                            name="minFollowers"
                                            value={campaignData.minFollowers}
                                            onChange={updateField}
                                        >
                                            <option value="">No Minimum</option>
                                            <option value="1000">1K+</option>
                                            <option value="5000">5K+</option>
                                            <option value="10000">10K+</option>
                                            <option value="50000">50K+</option>
                                            <option value="100000">100K+</option>
                                        </select>
                                    </div>


                                    <div className="brand-campaign-form-group">
                                        <label htmlFor="maxFollowers">
                                            Maximum Followers
                                        </label>

                                        <select
                                            id="maxFollowers"
                                            name="maxFollowers"
                                            value={campaignData.maxFollowers}
                                            onChange={updateField}
                                        >
                                            <option value="">No Maximum</option>
                                            <option value="10000">10K</option>
                                            <option value="50000">50K</option>
                                            <option value="100000">100K</option>
                                            <option value="500000">500K</option>
                                            <option value="1000000">1M+</option>
                                        </select>
                                    </div>


                                    <div className="brand-campaign-form-group">
                                        <label htmlFor="creatorCount">
                                            Number of Creators Required
                                        </label>

                                        <input
                                            type="number"
                                            id="creatorCount"
                                            name="creatorCount"
                                            min="1"
                                            placeholder="e.g. 5"
                                            value={campaignData.creatorCount}
                                            onChange={updateField}
                                        />
                                    </div>

                                </div>

                            </div>


                            {/* Budget and Timeline */}

                            <div className="brand-create-campaign-card">

                                <div className="brand-create-campaign-card-heading">

                                    <div className="brand-create-campaign-card-icon">
                                        <i className="fas fa-wallet"></i>
                                    </div>

                                    <div>
                                        <h3>Budget & Timeline</h3>
                                        <p>
                                            Set your campaign budget and schedule.
                                        </p>
                                    </div>

                                </div>


                                <div className="brand-create-campaign-grid">

                                    <div className="brand-campaign-form-group">
                                        <label htmlFor="campaignBudget">
                                            Total Campaign Budget (₹) <span>*</span>
                                        </label>

                                        <div className="brand-campaign-budget-input">
                                            <span>₹</span>

                                            <input
                                                type="number"
                                                id="campaignBudget"
                                                name="budget"
                                                min="1"
                                                placeholder="Enter total budget"
                                                value={campaignData.budget}
                                                onChange={updateField}
                                                required
                                            />
                                        </div>
                                    </div>


                                    <div className="brand-campaign-form-group">
                                        <label htmlFor="campaignStartDate">
                                            Campaign Start Date <span>*</span>
                                        </label>

                                        <input
                                            type="date"
                                            id="campaignStartDate"
                                            name="startDate"
                                            value={campaignData.startDate}
                                            onChange={updateField}
                                            required
                                        />
                                    </div>


                                    <div className="brand-campaign-form-group">
                                        <label htmlFor="campaignDeadline">
                                            Campaign End Date <span>*</span>
                                        </label>

                                        <input
                                            type="date"
                                            id="campaignDeadline"
                                            name="deadline"
                                            min={campaignData.startDate || undefined}
                                            value={campaignData.deadline}
                                            onChange={updateField}
                                            required
                                        />
                                    </div>

                                </div>

                            </div>


                            {/* Campaign Assets */}

                            <div className="brand-create-campaign-card">

                                <div className="brand-create-campaign-card-heading">

                                    <div className="brand-create-campaign-card-icon">
                                        <i className="fas fa-image"></i>
                                    </div>

                                    <div>
                                        <h3>Campaign Assets</h3>
                                        <p>
                                            Upload an image to help creators understand your campaign.
                                        </p>
                                    </div>

                                </div>


                                <label className="brand-campaign-upload">

                                    {campaignImage ? (
                                        <img
                                            src={campaignImage}
                                            alt="Campaign preview"
                                        />
                                    ) : (
                                        <>
                                            <i className="fas fa-cloud-upload-alt"></i>
                                            <strong>Upload Campaign Image</strong>
                                            <span>
                                                Drag and drop or browse your files
                                            </span>
                                            <small>JPG, PNG (Maximum 5MB)</small>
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


                            {/* Additional Requirements */}

                            <div className="brand-create-campaign-card">

                                <div className="brand-create-campaign-card-heading">

                                    <div className="brand-create-campaign-card-icon">
                                        <i className="fas fa-clipboard-list"></i>
                                    </div>

                                    <div>
                                        <h3>Additional Requirements</h3>
                                        <p>
                                            Share any specific instructions for participating creators.
                                        </p>
                                    </div>

                                </div>


                                <div className="brand-campaign-form-group">

                                    <label htmlFor="campaignRequirements">
                                        Creator Instructions
                                    </label>

                                    <textarea
                                        id="campaignRequirements"
                                        name="requirements"
                                        rows="5"
                                        placeholder="Mention content guidelines, brand guidelines, hashtags, product requirements, usage rights or any other important instructions..."
                                        value={campaignData.requirements}
                                        onChange={updateField}
                                    ></textarea>

                                </div>

                            </div>


                            {/* Form Actions */}

                            <div className="brand-create-campaign-actions">

                                <button
                                    type="button"
                                    className="btn btn-outline"
                                    onClick={(e) => handleSubmit(e, "Draft")}
                                >
                                    <i className="fas fa-save"></i>
                                    Save as Draft
                                </button>


                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                >
                                    <i className="fas fa-paper-plane"></i>
                                    Publish Campaign
                                </button>

                            </div>

                        </form>


                        {/* Success Message */}

                        {campaignStatus && (
                            <div className="brand-campaign-success-message">
                                <i className="fas fa-check-circle"></i>

                                <div>
                                    <strong>
                                        Campaign {campaignStatus} Successfully!
                                    </strong>
                                    <p>
                                        Your campaign information has been submitted.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setCampaignStatus("")}
                                >
                                    <i className="fas fa-times"></i>
                                </button>
                            </div>
                        )}

                    </div>

                </section>

            </main>

        </div>
    );
}

export default CreateCampaign;