
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import Sidebar from "../../components/dashboard/Sidebar";

function BrandEditCampaign() {

    const navigate = useNavigate();

    const campaign = JSON.parse(
        localStorage.getItem("selectedBrandCampaign") || "null"
    );

    const [formData, setFormData] = useState({
        name: campaign?.name || "",
        description: campaign?.description || "",
        platform: campaign?.platform || "Instagram",
        category: campaign?.category || "Fashion",
        budget: campaign?.budget || "",
        spent: campaign?.spent || 0,
        startDate: campaign?.startDate || "",
        deadline: campaign?.deadline || "",
        status: campaign?.status || "Draft"
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Campaign name is required.";
        }

        if (!formData.description.trim()) {
            newErrors.description = "Campaign description is required.";
        }

        if (Number(formData.budget) <= 0) {
            newErrors.budget = "Please enter a valid budget.";
        }

        if (Number(formData.budget) < Number(formData.spent)) {
            newErrors.budget = "Budget cannot be less than the amount already spent.";
        }

        if (!formData.startDate || !formData.deadline) {
            newErrors.date = "Please select campaign dates.";
        } else if (new Date(formData.deadline) < new Date(formData.startDate)) {
            newErrors.date = "Deadline cannot be before the start date.";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        const updatedCampaign = {
            ...campaign,
            ...formData,
            budget: Number(formData.budget),
            spent: Number(formData.spent)
        };

        localStorage.setItem(
            "selectedBrandCampaign",
            JSON.stringify(updatedCampaign)
        );

        const savedCampaigns = JSON.parse(
            localStorage.getItem("brandCampaigns") || "[]"
        );

        const existingCampaigns = savedCampaigns.length
            ? savedCampaigns
            : [campaign];

        const updatedCampaigns = existingCampaigns.map((item) =>
            item.id === campaign.id ? updatedCampaign : item
        );

        localStorage.setItem(
            "brandCampaigns",
            JSON.stringify(updatedCampaigns)
        );

        alert("Campaign updated successfully!");

        navigate("/dashboard/brand/campaigns");
    };

    if (!campaign) {
        return (
            <div className="dashboard-layout">
                <Sidebar role="brand" />
                <main className="dashboard-main">
                    <DashboardHeader
                        role="brand"
                        userName="Saanjhi Kalam"
                    />
                    <div className="brand-edit-empty">
                        <h3>Campaign not found</h3>
                        <button
                            className="btn btn-primary"
                            onClick={() => navigate("/dashboard/brand/campaigns")}
                        >
                            Back to Campaigns
                        </button>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="dashboard-layout">

            <Sidebar role="brand" />

            <main className="dashboard-main">

                <DashboardHeader
                    role="brand"
                    userName="Saanjhi Kalam"
                />

                <section className="brand-edit-campaign-section">

                    <div className="brand-edit-campaign-container">

                        {/* Heading */}
                        <div className="brand-edit-campaign-heading creator-profile-heading">
                            <div>
                                <h2>Edit Campaign</h2>
                                <p>
                                    Update your campaign details and manage your
                                    marketing requirements.
                                </p>
                            </div>

                            <button
                                type="button"
                                className="btn btn-outline"
                                onClick={() => navigate("/dashboard/brand/campaigns")}
                            >
                                <i className="fas fa-arrow-left"></i>
                                Back to Campaigns
                            </button>
                        </div>

                        {/* Form */}
                        <form
                            className="brand-edit-campaign-form"
                            onSubmit={handleSubmit}
                        >

                            <div className="brand-edit-form-heading">
                                <h3>Campaign Details</h3>
                                <p>Modify the information of your campaign.</p>
                            </div>

                            <div className="brand-edit-form-grid">

                                <div className="brand-edit-form-group full">
                                    <label>Campaign Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter campaign name"
                                    />
                                    {errors.name && <small>{errors.name}</small>}
                                </div>

                                <div className="brand-edit-form-group full">
                                    <label>Campaign Description *</label>
                                    <textarea
                                        name="description"
                                        rows="5"
                                        value={formData.description}
                                        onChange={handleChange}
                                        placeholder="Describe your campaign..."
                                    ></textarea>
                                    {errors.description && <small>{errors.description}</small>}
                                </div>

                                <div className="brand-edit-form-group">
                                    <label>Platform *</label>
                                    <select
                                        name="platform"
                                        value={formData.platform}
                                        onChange={handleChange}
                                    >
                                        <option>Instagram</option>
                                        <option>YouTube</option>
                                        <option>Facebook</option>
                                    </select>
                                </div>

                                <div className="brand-edit-form-group">
                                    <label>Category *</label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                    >
                                        <option>Fashion</option>
                                        <option>Beauty</option>
                                        <option>Technology</option>
                                        <option>Fitness</option>
                                        <option>Lifestyle</option>
                                        <option>Travel</option>
                                    </select>
                                </div>

                                <div className="brand-edit-form-group">
                                    <label>Total Campaign Budget (₹) *</label>
                                    <input
                                        type="number"
                                        name="budget"
                                        min="1"
                                        value={formData.budget}
                                        onChange={handleChange}
                                    />
                                    {errors.budget && <small>{errors.budget}</small>}
                                </div>

                                <div className="brand-edit-form-group">
                                    <label>Campaign Status</label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                    >
                                        <option>Draft</option>
                                        <option>Active</option>
                                        <option>Paused</option>
                                        <option>Completed</option>
                                    </select>
                                </div>

                                <div className="brand-edit-form-group">
                                    <label>Start Date *</label>
                                    <input
                                        type="date"
                                        name="startDate"
                                        value={formData.startDate}
                                        onChange={handleChange}
                                    />
                                    {errors.date && <small>{errors.date}</small>}
                                </div>

                                <div className="brand-edit-form-group">
                                    <label>Campaign Deadline *</label>
                                    <input
                                        type="date"
                                        name="deadline"
                                        value={formData.deadline}
                                        onChange={handleChange}
                                    />
                                </div>

                            </div>

                            {/* Budget Information */}
                            <div className="brand-edit-budget-info">
                                <i className="fas fa-info-circle"></i>
                                Amount already spent:
                                <strong>
                                    ₹{Number(formData.spent).toLocaleString("en-IN")}
                                </strong>
                            </div>

                            {/* Footer */}
                            <div className="brand-edit-form-footer">

                                <button
                                    type="button"
                                    className="btn btn-outline"
                                    onClick={() => navigate("/dashboard/brand/campaigns")}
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

                        </form>

                    </div>

                </section>

            </main>
        </div>
    );
}

export default BrandEditCampaign;
