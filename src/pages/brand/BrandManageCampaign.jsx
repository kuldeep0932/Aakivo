
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import Sidebar from "../../components/dashboard/Sidebar";

function BrandManageCampaign() {
    const navigate = useNavigate();

    const campaign = JSON.parse(
        localStorage.getItem("selectedBrandCampaign") || "null"
    );

    const [status, setStatus] = useState(campaign?.status || "Active");

    const formatPrice = (amount) =>
        `₹${Number(amount).toLocaleString("en-IN")}`;

    const creators = [
        {
            id: 1,
            name: "Ananya Sharma",
            username: "@ananya.creates",
            platform: "Instagram",
            followers: "125K",
            deliverables: "2 Reels, 3 Stories",
            progress: 100,
            status: "Completed",
            payment: 8000
        },
        {
            id: 2,
            name: "Priya Kapoor",
            username: "@priya.beauty",
            platform: "Instagram",
            followers: "210K",
            deliverables: "1 Reel, 2 Stories",
            progress: 75,
            status: "In Progress",
            payment: 7000
        },
        {
            id: 3,
            name: "Rahul Verma",
            username: "@rahul.tech",
            platform: "YouTube",
            followers: "85K",
            deliverables: "1 Video",
            progress: 40,
            status: "In Progress",
            payment: 10000
        }
    ];

    if (!campaign) {
        return (
            <div className="dashboard-layout">
                <Sidebar role="brand" />
                <main className="dashboard-main">
                    <DashboardHeader
                        role="brand"
                        userName="Saanjhi Kalam"
                    />
                    <div className="brand-manage-empty">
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

    const remaining = campaign.budget - campaign.spent;

    const handleStatus = (newStatus) => {
        setStatus(newStatus);
        const updated = { ...campaign, status: newStatus };
        localStorage.setItem(
            "selectedBrandCampaign",
            JSON.stringify(updated)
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

                <section className="brand-manage-section">
                    <div className="brand-manage-container">

                        {/* Heading */}
                        <div className="brand-manage-heading creator-profile-heading">
                            <div>
                                <h2>{campaign.name}</h2>
                                <p>{campaign.description}</p>
                            </div>

                            <div className="brand-manage-heading-actions">
                                <button
                                    className="btn btn-outline"
                                    onClick={() => navigate("/dashboard/brand/campaigns")}
                                >
                                    <i className="fas fa-arrow-left"></i>
                                    Back
                                </button>

                                <button
                                    className="btn btn-primary"
                                    onClick={() => {
                                        localStorage.setItem(
                                            "selectedBrandCampaign",
                                            JSON.stringify(campaign)
                                        );
                                        navigate(`/dashboard/brand/edit-campaign/${campaign.id}`);
                                    }}
                                >
                                    <i className="fas fa-edit"></i>
                                    Edit Campaign
                                </button>
                            </div>
                        </div>

                        {/* Campaign Overview */}
                        <div className="brand-manage-overview">

                            <div className="brand-manage-overview-card">
                                <span>Campaign Budget</span>
                                <h3>{formatPrice(campaign.budget)}</h3>
                                <i className="fas fa-wallet"></i>
                            </div>

                            <div className="brand-manage-overview-card">
                                <span>Total Spent</span>
                                <h3>{formatPrice(campaign.spent)}</h3>
                                <i className="fas fa-money-bill-wave"></i>
                            </div>

                            <div className="brand-manage-overview-card">
                                <span>Remaining Budget</span>
                                <h3>{formatPrice(remaining)}</h3>
                                <i className="fas fa-chart-pie"></i>
                            </div>

                            <div className="brand-manage-overview-card">
                                <span>Creators Hired</span>
                                <h3>{campaign.creators}</h3>
                                <i className="fas fa-users"></i>
                            </div>

                        </div>

                        {/* Campaign Information */}
                        <div className="brand-manage-info-card">

                            <div className="brand-manage-card-heading">
                                <div>
                                    <h3>Campaign Information</h3>
                                    <p>Overview of your campaign details.</p>
                                </div>

                                <span className={`brand-campaign-status ${status.toLowerCase()}`}>
                                    {status}
                                </span>
                            </div>

                            <div className="brand-manage-info-grid">

                                <div>
                                    <span>Campaign Name</span>
                                    <strong>{campaign.name}</strong>
                                </div>

                                <div>
                                    <span>Category</span>
                                    <strong>{campaign.category}</strong>
                                </div>

                                <div>
                                    <span>Platform</span>
                                    <strong>{campaign.platform}</strong>
                                </div>

                                <div>
                                    <span>Start Date</span>
                                    <strong>{campaign.startDate}</strong>
                                </div>

                                <div>
                                    <span>Campaign Deadline</span>
                                    <strong>{campaign.deadline}</strong>
                                </div>

                                <div>
                                    <span>Campaign Status</span>
                                    <strong>{status}</strong>
                                </div>

                            </div>

                        </div>

                        {/* Progress */}
                        <div className="brand-manage-progress-card">

                            <div className="brand-manage-card-heading">
                                <div>
                                    <h3>Campaign Progress</h3>
                                    <p>Monitor your campaign completion.</p>
                                </div>

                                <strong>{campaign.progress}%</strong>
                            </div>

                            <div className="brand-manage-progress-track">
                                <div
                                    className="brand-manage-progress-fill"
                                    style={{ width: `${campaign.progress}%` }}
                                ></div>
                            </div>

                            <div className="brand-manage-progress-bottom">
                                <span>Campaign started: {campaign.startDate}</span>
                                <span>Deadline: {campaign.deadline}</span>
                            </div>

                        </div>

                        {/* Creator Table */}
                        <div className="brand-manage-creators-card">

                            <div className="brand-manage-card-heading">
                                <div>
                                    <h3>Hired Creators</h3>
                                    <p>Manage creators participating in this campaign.</p>
                                </div>

                                <span>{creators.length} Creators</span>
                            </div>

                            <div className="brand-manage-table-wrapper">

                                <table className="brand-manage-table">
                                    <thead>
                                        <tr>
                                            <th>Creator</th>
                                            <th>Platform</th>
                                            <th>Followers</th>
                                            <th>Deliverables</th>
                                            <th>Progress</th>
                                            <th>Payment</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {creators.map((creator) => (
                                            <tr key={creator.id}>
                                                <td>
                                                    <div className="brand-manage-creator">
                                                        <div className="brand-manage-creator-avatar">
                                                            {creator.name.split(" ").map(word => word[0]).join("")}
                                                        </div>
                                                        <div>
                                                            <strong>{creator.name}</strong>
                                                            <span>{creator.username}</span>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td>{creator.platform}</td>
                                                <td>{creator.followers}</td>
                                                <td>{creator.deliverables}</td>

                                                <td>
                                                    <div className="brand-manage-creator-progress">
                                                        <span>{creator.progress}%</span>
                                                        <div>
                                                            <div style={{ width: `${creator.progress}%` }}></div>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td>{formatPrice(creator.payment)}</td>

                                                <td>
                                                    <span className={`brand-manage-creator-status ${creator.status.toLowerCase().replace(" ", "-")}`}>
                                                        {creator.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                            </div>
                        </div>

                        {/* Campaign Actions */}
                        <div className="brand-manage-actions-card">
                            <div>
                                <h3>Campaign Actions</h3>
                                <p>Manage the current campaign status.</p>
                            </div>

                            <div className="brand-manage-action-buttons">

                                {status === "Active" && (
                                    <button
                                        className="btn btn-outline"
                                        onClick={() => handleStatus("Paused")}
                                    >
                                        <i className="fas fa-pause"></i>
                                        Pause Campaign
                                    </button>
                                )}

                                {status === "Paused" && (
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => handleStatus("Active")}
                                    >
                                        <i className="fas fa-play"></i>
                                        Resume Campaign
                                    </button>
                                )}

                                {status !== "Completed" && (
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => {
                                            if (window.confirm("Are you sure you want to mark this campaign as completed?")) {
                                                handleStatus("Completed");
                                            }
                                        }}
                                    >
                                        <i className="fas fa-check"></i>
                                        Complete Campaign
                                    </button>
                                )}

                            </div>
                        </div>

                    </div>
                </section>

            </main>
        </div>
    );
}

export default BrandManageCampaign;