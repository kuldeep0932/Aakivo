
import { useState } from "react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import Sidebar from "../../components/dashboard/Sidebar";
import { Link, NavLink, useNavigate } from "react-router-dom";

function BrandMyCampaigns() {

    const [searchTerm, setSearchTerm] = useState("");
    const [activeStatus, setActiveStatus] = useState("All");
    const [selectedCampaign, setSelectedCampaign] = useState(null);

    const campaigns = [
        {
            id: 1,
            name: "Summer Fashion Campaign",
            description: "Promote our latest summer fashion collection.",
            platform: "Instagram",
            category: "Fashion",
            creators: 8,
            budget: 25000,
            spent: 15000,
            startDate: "01 Dec 2026",
            deadline: "20 Dec 2026",
            status: "Active",
            progress: 60
        },
        {
            id: 2,
            name: "Product Launch Promotion",
            description: "Create awareness for our new product launch.",
            platform: "YouTube",
            category: "Technology",
            creators: 5,
            budget: 40000,
            spent: 20000,
            startDate: "05 Dec 2026",
            deadline: "25 Dec 2026",
            status: "Active",
            progress: 50
        },
        {
            id: 3,
            name: "Beauty & Lifestyle Promotion",
            description: "Collaborate with beauty and lifestyle creators.",
            platform: "Instagram",
            category: "Beauty",
            creators: 6,
            budget: 30000,
            spent: 12000,
            startDate: "08 Dec 2026",
            deadline: "28 Dec 2026",
            status: "Active",
            progress: 40
        },
        {
            id: 4,
            name: "Winter Collection Campaign",
            description: "Promote our winter clothing collection.",
            platform: "Facebook",
            category: "Fashion",
            creators: 4,
            budget: 20000,
            spent: 20000,
            startDate: "10 Nov 2026",
            deadline: "30 Nov 2026",
            status: "Completed",
            progress: 100
        },
        {
            id: 5,
            name: "Fitness Product Promotion",
            description: "Promote our latest fitness products.",
            platform: "Instagram",
            category: "Fitness",
            creators: 3,
            budget: 15000,
            spent: 5000,
            startDate: "15 Dec 2026",
            deadline: "30 Dec 2026",
            status: "Draft",
            progress: 0
        },
        {
            id: 6,
            name: "Festive Brand Awareness",
            description: "Increase festive season brand awareness.",
            platform: "YouTube",
            category: "Lifestyle",
            creators: 7,
            budget: 35000,
            spent: 10000,
            startDate: "01 Dec 2026",
            deadline: "22 Dec 2026",
            status: "Paused",
            progress: 30
        }
    ];

    const formatPrice = (amount) =>
        `₹${amount.toLocaleString("en-IN")}`;

    const getStatusClass = (status) => {
        return status.toLowerCase();
    };

    const filteredCampaigns = campaigns.filter((campaign) => {

        const matchesSearch =
            campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            campaign.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            campaign.platform.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
            activeStatus === "All" ||
            campaign.status === activeStatus;

        return matchesSearch && matchesStatus;
    });

    const totalBudget = campaigns.reduce(
        (total, item) => total + item.budget, 0
    );

    const totalSpent = campaigns.reduce(
        (total, item) => total + item.spent, 0
    );

    const navigate = useNavigate();

    const handleManageCampaign = (campaign) => {
        localStorage.setItem(
            "selectedBrandCampaign",
            JSON.stringify(campaign)
        );

        navigate(`/dashboard/brand/campaigns/${campaign.id}`);
    };

    const handleEditCampaign = (campaign) => {
        localStorage.setItem(
            "selectedBrandCampaign",
            JSON.stringify(campaign)
        );

        navigate(`/dashboard/brand/edit-campaign/${campaign.id}`);
    };
    return (
        <div className="dashboard-layout">

            <Sidebar role="brand" />

            <main className="dashboard-main">

                <DashboardHeader
                    role="brand"
                    userName="Saanjhi Kalam"
                />

                <section className="brand-campaigns-section">

                    <div className="brand-campaigns-container">

                        {/* Page Heading */}
                        <div className="brand-campaigns-heading creator-profile-heading">

                            <div>
                                <h2>My Campaigns</h2>
                                <p>
                                    Manage your campaigns, track progress
                                    and monitor creator collaborations.
                                </p>
                            </div>

                            <NavLink
                                to={"/dashboard/brand/create-campaign"}
                                className="btn btn-primary"
                            >
                                <i className="fas fa-plus"></i>
                                Create Campaign
                            </NavLink>

                        </div>

                        {/* Campaign Statistics */}
                        <div className="brand-campaigns-stats">

                            <div className="brand-campaign-stat">
                                <div className="brand-campaign-stat-icon purple">
                                    <i className="fas fa-bullhorn"></i>
                                </div>
                                <div>
                                    <span>Total Campaigns</span>
                                    <h3>{campaigns.length.toString().padStart(2, "0")}</h3>
                                </div>
                            </div>

                            <div className="brand-campaign-stat">
                                <div className="brand-campaign-stat-icon green">
                                    <i className="fas fa-play-circle"></i>
                                </div>
                                <div>
                                    <span>Active Campaigns</span>
                                    <h3>
                                        {campaigns.filter(
                                            item => item.status === "Active"
                                        ).length.toString().padStart(2, "0")}
                                    </h3>
                                </div>
                            </div>

                            <div className="brand-campaign-stat">
                                <div className="brand-campaign-stat-icon blue">
                                    <i className="fas fa-check-circle"></i>
                                </div>
                                <div>
                                    <span>Completed</span>
                                    <h3>
                                        {campaigns.filter(
                                            item => item.status === "Completed"
                                        ).length.toString().padStart(2, "0")}
                                    </h3>
                                </div>
                            </div>

                            <div className="brand-campaign-stat">
                                <div className="brand-campaign-stat-icon orange">
                                    <i className="fas fa-wallet"></i>
                                </div>
                                <div>
                                    <span>Total Budget</span>
                                    <h3>{formatPrice(totalBudget)}</h3>
                                </div>
                            </div>

                        </div>

                        {/* Campaign Management */}
                        <div className="brand-campaigns-table-card">

                            {/* Table Header */}
                            <div className="brand-campaigns-table-header">

                                <div>
                                    <h3>All Campaigns</h3>
                                    <p>
                                        View and manage all your brand campaigns.
                                    </p>
                                </div>

                                <span>
                                    {filteredCampaigns.length} Campaigns
                                </span>

                            </div>

                            {/* Search and Filters */}
                            <div className="brand-campaigns-toolbar">

                                <div className="brand-campaigns-search">
                                    <i className="fas fa-search"></i>

                                    <input
                                        type="text"
                                        placeholder="Search campaigns..."
                                        value={searchTerm}
                                        onChange={(e) =>
                                            setSearchTerm(e.target.value)
                                        }
                                    />

                                    {searchTerm && (
                                        <button
                                            type="button"
                                            onClick={() => setSearchTerm("")}
                                        >
                                            <i className="fas fa-times"></i>
                                        </button>
                                    )}
                                </div>

                                <div className="brand-campaigns-status-filter">

                                    {["All", "Active", "Completed", "Paused", "Draft"].map(
                                        (status) => (
                                            <button
                                                type="button"
                                                key={status}
                                                className={
                                                    activeStatus === status ? "active" : ""
                                                }
                                                onClick={() => setActiveStatus(status)}
                                            >
                                                {status}
                                            </button>
                                        )
                                    )}

                                </div>

                            </div>

                            {/* Campaign Table */}
                            <div className="brand-campaigns-table-wrapper">

                                <table className="brand-campaigns-table">

                                    <thead>
                                        <tr>
                                            <th>Campaign</th>
                                            <th>Platform</th>
                                            <th>Creators</th>
                                            <th>Budget</th>
                                            <th>Progress</th>
                                            <th>Deadline</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {filteredCampaigns.map((campaign) => (

                                            <tr key={campaign.id}>

                                                <td>
                                                    <div className="brand-campaign-table-info">

                                                        <div className="brand-campaign-table-icon">
                                                            <i className="fas fa-bullhorn"></i>
                                                        </div>

                                                        <div>
                                                            <strong>{campaign.name}</strong>
                                                            <span>{campaign.category}</span>
                                                        </div>

                                                    </div>
                                                </td>

                                                <td>
                                                    <span className="brand-campaign-platform">

                                                        {campaign.platform === "Instagram" && (
                                                            <i className="fab fa-instagram"></i>
                                                        )}

                                                        {campaign.platform === "YouTube" && (
                                                            <i className="fab fa-youtube"></i>
                                                        )}

                                                        {campaign.platform === "Facebook" && (
                                                            <i className="fab fa-facebook-f"></i>
                                                        )}

                                                        {campaign.platform}

                                                    </span>
                                                </td>

                                                <td>
                                                    <span className="brand-campaign-creators">
                                                        <i className="fas fa-users"></i>
                                                        {campaign.creators}
                                                    </span>
                                                </td>

                                                <td>
                                                    <div className="brand-campaign-budget">
                                                        <strong>{formatPrice(campaign.budget)}</strong>
                                                        <span>Spent: {formatPrice(campaign.spent)}</span>
                                                    </div>
                                                </td>

                                                <td>
                                                    <div className="brand-campaign-progress">

                                                        <div className="brand-campaign-progress-info">
                                                            <span>{campaign.progress}%</span>
                                                        </div>

                                                        <div className="brand-campaign-progress-track">
                                                            <div
                                                                className="brand-campaign-progress-fill"
                                                                style={{
                                                                    width: `${campaign.progress}%`
                                                                }}
                                                            ></div>
                                                        </div>

                                                    </div>
                                                </td>

                                                <td>{campaign.deadline}</td>

                                                <td>
                                                    <span className={`brand-campaign-status ${getStatusClass(campaign.status)}`}>
                                                        {campaign.status}
                                                    </span>
                                                </td>

                                                <td>
                                                    <div className="brand-campaign-actions">

                                                        <button
                                                            type="button"
                                                            title="View Campaign"
                                                            onClick={() => setSelectedCampaign(campaign)}
                                                        >
                                                            <i className="fas fa-eye"></i>
                                                        </button>

                                                        <button
                                                            type="button"
                                                            title="Edit Campaign"
                                                            onClick={() => handleEditCampaign(campaign)}
                                                        >
                                                            <i className="fas fa-edit"></i>
                                                        </button>
                                                    </div>
                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                                {filteredCampaigns.length === 0 && (
                                    <div className="brand-campaigns-empty">
                                        <i className="fas fa-folder-open"></i>
                                        <h4>No campaigns found</h4>
                                        <p>
                                            Try changing your search or status filter.
                                        </p>
                                    </div>
                                )}

                            </div>

                            {/* Table Footer */}
                            <div className="brand-campaigns-table-footer">
                                Showing {filteredCampaigns.length} of {campaigns.length} campaigns
                            </div>

                        </div>

                        {/* Campaign Details Modal */}
                        {selectedCampaign && (

                            <div
                                className="brand-campaign-modal-overlay"
                                onClick={() => setSelectedCampaign(null)}
                            >

                                <div
                                    className="brand-campaign-modal"
                                    onClick={(e) => e.stopPropagation()}
                                >

                                    <div className="brand-campaign-modal-header">

                                        <div>
                                            <span>CAMPAIGN DETAILS</span>
                                            <h3>{selectedCampaign.name}</h3>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => setSelectedCampaign(null)}
                                        >
                                            <i className="fas fa-times"></i>
                                        </button>

                                    </div>

                                    <p className="brand-campaign-modal-description">
                                        {selectedCampaign.description}
                                    </p>

                                    <div className="brand-campaign-modal-grid">

                                        <div>
                                            <span>Platform</span>
                                            <strong>{selectedCampaign.platform}</strong>
                                        </div>

                                        <div>
                                            <span>Category</span>
                                            <strong>{selectedCampaign.category}</strong>
                                        </div>

                                        <div>
                                            <span>Creators Hired</span>
                                            <strong>{selectedCampaign.creators}</strong>
                                        </div>

                                        <div>
                                            <span>Campaign Status</span>
                                            <strong>{selectedCampaign.status}</strong>
                                        </div>

                                        <div>
                                            <span>Total Budget</span>
                                            <strong>{formatPrice(selectedCampaign.budget)}</strong>
                                        </div>

                                        <div>
                                            <span>Amount Spent</span>
                                            <strong>{formatPrice(selectedCampaign.spent)}</strong>
                                        </div>

                                        <div>
                                            <span>Start Date</span>
                                            <strong>{selectedCampaign.startDate}</strong>
                                        </div>

                                        <div>
                                            <span>Deadline</span>
                                            <strong>{selectedCampaign.deadline}</strong>
                                        </div>

                                    </div>

                                    <div className="brand-campaign-modal-progress">
                                        <div>
                                            <strong>Campaign Progress</strong>
                                            <span>{selectedCampaign.progress}%</span>
                                        </div>

                                        <div className="brand-campaign-progress-track">
                                            <div
                                                className="brand-campaign-progress-fill"
                                                style={{
                                                    width: `${selectedCampaign.progress}%`
                                                }}
                                            ></div>
                                        </div>
                                    </div>

                                    <div className="brand-campaign-modal-footer">

                                        <button
                                            type="button"
                                            className="btn btn-outline"
                                            onClick={() => setSelectedCampaign(null)}
                                        >
                                            Close
                                        </button>

                                        <button
                                            type="button"
                                            className="btn btn-primary"
                                            onClick={() => handleManageCampaign(selectedCampaign)}
                                        >
                                            Manage Campaign
                                            <i className="fas fa-arrow-right"></i>
                                        </button>

                                    </div>

                                </div>

                            </div>

                        )}

                    </div>

                </section>

            </main>

        </div>
    );
}

export default BrandMyCampaigns;
