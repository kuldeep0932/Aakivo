
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import Sidebar from "../../components/dashboard/Sidebar";

function BrandCollaborations() {

    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState("");
    const [activeStatus, setActiveStatus] = useState("All");
    const [selectedCollaboration, setSelectedCollaboration] = useState(null);

    const [collaborations, setCollaborations] = useState([
        {
            id: 1,
            creator: "Ananya Sharma",
            username: "@ananya.creates",
            initials: "AS",
            campaign: "Summer Fashion Campaign",
            category: "Fashion",
            platform: "Instagram",
            deliverables: "2 Reels, 3 Stories",
            startDate: "01 Dec 2026",
            deadline: "28 Dec 2026",
            budget: 12000,
            paid: 8000,
            progress: 75,
            status: "Active"
        },
        {
            id: 2,
            creator: "Rahul Verma",
            username: "@rahul.tech",
            initials: "RV",
            campaign: "Product Launch Promotion",
            category: "Technology",
            platform: "YouTube",
            deliverables: "1 YouTube Video",
            startDate: "05 Dec 2026",
            deadline: "25 Dec 2026",
            budget: 18000,
            paid: 9000,
            progress: 50,
            status: "Active"
        },
        {
            id: 3,
            creator: "Priya Kapoor",
            username: "@priya.beauty",
            initials: "PK",
            campaign: "Beauty & Lifestyle Promotion",
            category: "Beauty",
            platform: "Instagram",
            deliverables: "1 Reel, 2 Stories",
            startDate: "08 Dec 2026",
            deadline: "28 Dec 2026",
            budget: 15000,
            paid: 15000,
            progress: 100,
            status: "Completed"
        },
        {
            id: 4,
            creator: "Simran Kaur",
            username: "@simran.lifestyle",
            initials: "SK",
            campaign: "Festive Brand Awareness",
            category: "Lifestyle",
            platform: "Facebook",
            deliverables: "2 Posts, 1 Video",
            startDate: "12 Dec 2026",
            deadline: "30 Dec 2026",
            budget: 8500,
            paid: 0,
            progress: 0,
            status: "Pending"
        },
        {
            id: 5,
            creator: "Rohan Mehta",
            username: "@rohanfitness",
            initials: "RM",
            campaign: "Fitness Product Promotion",
            category: "Fitness",
            platform: "YouTube",
            deliverables: "1 Review Video",
            startDate: "10 Dec 2026",
            deadline: "31 Dec 2026",
            budget: 10000,
            paid: 5000,
            progress: 45,
            status: "Active"
        },
        {
            id: 6,
            creator: "Arjun Malhotra",
            username: "@arjuncreates",
            initials: "AM",
            campaign: "Travel Brand Promotion",
            category: "Travel",
            platform: "Instagram",
            deliverables: "2 Reels, 1 Story",
            startDate: "15 Nov 2026",
            deadline: "10 Dec 2026",
            budget: 11000,
            paid: 11000,
            progress: 100,
            status: "Completed"
        }
    ]);

    const formatPrice = (amount) =>
        `₹${Number(amount).toLocaleString("en-IN")}`;

    const filteredCollaborations = collaborations.filter((item) => {

        const matchesSearch =
            item.creator.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.campaign.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.category.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
            activeStatus === "All" ||
            item.status === activeStatus;

        return matchesSearch && matchesStatus;
    });

    const totalBudget = collaborations.reduce(
        (total, item) => total + item.budget, 0
    );

    const activeCount = collaborations.filter(
        item => item.status === "Active"
    ).length;

    const completedCount = collaborations.filter(
        item => item.status === "Completed"
    ).length;

    const pendingCount = collaborations.filter(
        item => item.status === "Pending"
    ).length;

    const updateStatus = (id, newStatus) => {

        setCollaborations(previous =>
            previous.map(item =>
                item.id === id
                    ? {
                        ...item,
                        status: newStatus,
                        progress: newStatus === "Completed"
                            ? 100
                            : item.progress
                    }
                    : item
            )
        );

        setSelectedCollaboration(previous =>
            previous && previous.id === id
                ? {
                    ...previous,
                    status: newStatus,
                    progress: newStatus === "Completed"
                        ? 100
                        : previous.progress
                }
                : previous
        );
    };

    const getStatusClass = (status) => {
        return status.toLowerCase().replace(" ", "-");
    };

    const getPlatformIcon = (platform) => {

        if (platform === "Instagram") return "fab fa-instagram";
        if (platform === "YouTube") return "fab fa-youtube";
        if (platform === "Facebook") return "fab fa-facebook-f";

        return "fas fa-globe";
    };

    return (
        <div className="dashboard-layout">

            <Sidebar role="brand" />

            <main className="dashboard-main">

                <DashboardHeader
                    role="brand"
                    userName="Saanjhi Kalam"
                />

                <section className="brand-collaborations-section">

                    <div className="brand-collaborations-container">

                        {/* Page Heading */}

                        <div className="brand-collaborations-heading creator-profile-heading">

                            <div>
                                <h2>My Collaborations</h2>

                                <p>
                                    Manage your creator partnerships, monitor
                                    deliverables and track collaboration progress.
                                </p>
                            </div>

                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() =>
                                    navigate("/dashboard/brand/discover-creators")
                                }
                            >
                                <i className="fas fa-plus"></i>
                                Find Creators
                            </button>

                        </div>

                        {/* Overview Statistics */}

                        <div className="brand-collaborations-stats">

                            <div className="brand-collaboration-stat-card">

                                <div className="brand-collaboration-stat-icon purple">
                                    <i className="fas fa-handshake"></i>
                                </div>

                                <div>
                                    <span>Total Collaborations</span>
                                    <h3>
                                        {collaborations.length
                                            .toString()
                                            .padStart(2, "0")}
                                    </h3>
                                    <small>All partnerships</small>
                                </div>

                            </div>

                            <div className="brand-collaboration-stat-card">

                                <div className="brand-collaboration-stat-icon green">
                                    <i className="fas fa-play-circle"></i>
                                </div>

                                <div>
                                    <span>Active Collaborations</span>
                                    <h3>
                                        {activeCount.toString().padStart(2, "0")}
                                    </h3>
                                    <small>Currently running</small>
                                </div>

                            </div>

                            <div className="brand-collaboration-stat-card">

                                <div className="brand-collaboration-stat-icon blue">
                                    <i className="fas fa-check-circle"></i>
                                </div>

                                <div>
                                    <span>Completed</span>
                                    <h3>
                                        {completedCount.toString().padStart(2, "0")}
                                    </h3>
                                    <small>Successfully finished</small>
                                </div>

                            </div>

                            <div className="brand-collaboration-stat-card">

                                <div className="brand-collaboration-stat-icon orange">
                                    <i className="fas fa-clock"></i>
                                </div>

                                <div>
                                    <span>Pending</span>
                                    <h3>
                                        {pendingCount.toString().padStart(2, "0")}
                                    </h3>
                                    <small>Awaiting commencement</small>
                                </div>

                            </div>

                        </div>

                        {/* Collaboration Table */}

                        <div className="brand-collaborations-table-card">

                            <div className="brand-collaborations-table-header">

                                <div>
                                    <h3>All Collaborations</h3>

                                    <p>
                                        Track and manage your creator partnerships.
                                    </p>
                                </div>

                                <span>
                                    {filteredCollaborations.length} Collaborations
                                </span>

                            </div>

                            {/* Search and Filters */}

                            <div className="brand-collaborations-toolbar">

                                <div className="brand-collaborations-search">

                                    <i className="fas fa-search"></i>

                                    <input
                                        type="text"
                                        placeholder="Search creator or campaign..."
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

                                <div className="brand-collaborations-filters">

                                    {[
                                        "All",
                                        "Active",
                                        "Pending",
                                        "Completed"
                                    ].map(status => (

                                        <button
                                            key={status}
                                            type="button"
                                            className={
                                                activeStatus === status
                                                    ? "active"
                                                    : ""
                                            }
                                            onClick={() =>
                                                setActiveStatus(status)
                                            }
                                        >
                                            {status}
                                        </button>

                                    ))}

                                </div>

                            </div>

                            {/* Table */}

                            <div className="brand-collaborations-table-wrapper">

                                <table className="brand-collaborations-table">

                                    <thead>
                                        <tr>
                                            <th>Creator</th>
                                            <th>Campaign</th>
                                            <th>Platform</th>
                                            <th>Deliverables</th>
                                            <th>Budget</th>
                                            <th>Progress</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {filteredCollaborations.map(item => (

                                            <tr key={item.id}>

                                                <td>
                                                    <div className="brand-collaboration-creator">

                                                        <div className="brand-collaboration-avatar">
                                                            {item.initials}
                                                        </div>

                                                        <div>
                                                            <strong>{item.creator}</strong>
                                                            <span>{item.username}</span>
                                                        </div>

                                                    </div>
                                                </td>

                                                <td>
                                                    <div className="brand-collaboration-campaign">
                                                        <strong>{item.campaign}</strong>
                                                        <span>{item.category}</span>
                                                    </div>
                                                </td>

                                                <td>
                                                    <span className="brand-collaboration-platform">
                                                        <i className={getPlatformIcon(item.platform)}></i>
                                                        {item.platform}
                                                    </span>
                                                </td>

                                                <td>
                                                    <span className="brand-collaboration-deliverables">
                                                        {item.deliverables}
                                                    </span>
                                                </td>

                                                <td>
                                                    <div className="brand-collaboration-budget">
                                                        <strong>{formatPrice(item.budget)}</strong>
                                                        <span>
                                                            Paid: {formatPrice(item.paid)}
                                                        </span>
                                                    </div>
                                                </td>

                                                <td>
                                                    <div className="brand-collaboration-progress">

                                                        <strong>{item.progress}%</strong>

                                                        <div className="brand-collaboration-progress-track">
                                                            <div
                                                                className="brand-collaboration-progress-fill"
                                                                style={{
                                                                    width: `${item.progress}%`
                                                                }}
                                                            ></div>
                                                        </div>

                                                    </div>
                                                </td>

                                                <td>
                                                    <span className={`brand-collaboration-status ${getStatusClass(item.status)}`}>
                                                        {item.status}
                                                    </span>
                                                </td>

                                                <td>
                                                    <div className="brand-collaboration-actions">

                                                        <button
                                                            type="button"
                                                            title="View Collaboration"
                                                            onClick={() =>
                                                                setSelectedCollaboration(item)
                                                            }
                                                        >
                                                            <i className="fas fa-eye"></i>
                                                        </button>

                                                        <button
                                                            type="button"
                                                            title="View Creator Profile"
                                                            onClick={() =>
                                                                navigate(`/creator-profile/${item.id}`)
                                                            }
                                                        >
                                                            <i className="fas fa-user"></i>
                                                        </button>

                                                    </div>
                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                                {filteredCollaborations.length === 0 && (

                                    <div className="brand-collaborations-empty">
                                        <i className="fas fa-search"></i>
                                        <h4>No collaborations found</h4>
                                        <p>
                                            Try changing your search or status filter.
                                        </p>
                                    </div>

                                )}

                            </div>

                            <div className="brand-collaborations-table-footer">
                                Showing {filteredCollaborations.length} of{" "}
                                {collaborations.length} collaborations
                            </div>

                        </div>

                        {/* Collaboration Details Popup */}

                        {selectedCollaboration && (

                            <div
                                className="brand-collaboration-modal-overlay"
                                onClick={() =>
                                    setSelectedCollaboration(null)
                                }
                            >

                                <div
                                    className="brand-collaboration-modal"
                                    onClick={(e) => e.stopPropagation()}
                                >

                                    <div className="brand-collaboration-modal-header">

                                        <div>
                                            <span>COLLABORATION DETAILS</span>
                                            <h3>
                                                {selectedCollaboration.creator}
                                            </h3>
                                            <p>
                                                {selectedCollaboration.username}
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setSelectedCollaboration(null)
                                            }
                                        >
                                            <i className="fas fa-times"></i>
                                        </button>

                                    </div>

                                    <div className="brand-collaboration-modal-campaign">

                                        <span>Campaign</span>
                                        <strong>
                                            {selectedCollaboration.campaign}
                                        </strong>

                                    </div>

                                    <div className="brand-collaboration-modal-grid">

                                        <div>
                                            <span>Platform</span>
                                            <strong>
                                                {selectedCollaboration.platform}
                                            </strong>
                                        </div>

                                        <div>
                                            <span>Category</span>
                                            <strong>
                                                {selectedCollaboration.category}
                                            </strong>
                                        </div>

                                        <div>
                                            <span>Deliverables</span>
                                            <strong>
                                                {selectedCollaboration.deliverables}
                                            </strong>
                                        </div>

                                        <div>
                                            <span>Start Date</span>
                                            <strong>
                                                {selectedCollaboration.startDate}
                                            </strong>
                                        </div>

                                        <div>
                                            <span>Deadline</span>
                                            <strong>
                                                {selectedCollaboration.deadline}
                                            </strong>
                                        </div>

                                        <div>
                                            <span>Total Budget</span>
                                            <strong>
                                                {formatPrice(selectedCollaboration.budget)}
                                            </strong>
                                        </div>

                                        <div>
                                            <span>Amount Paid</span>
                                            <strong>
                                                {formatPrice(selectedCollaboration.paid)}
                                            </strong>
                                        </div>

                                        <div>
                                            <span>Remaining Payment</span>
                                            <strong>
                                                {formatPrice(
                                                    selectedCollaboration.budget -
                                                    selectedCollaboration.paid
                                                )}
                                            </strong>
                                        </div>

                                    </div>

                                    <div className="brand-collaboration-modal-progress">

                                        <div>
                                            <strong>Collaboration Progress</strong>
                                            <span>
                                                {selectedCollaboration.progress}%
                                            </span>
                                        </div>

                                        <div className="brand-collaboration-progress-track">
                                            <div
                                                className="brand-collaboration-progress-fill"
                                                style={{
                                                    width: `${selectedCollaboration.progress}%`
                                                }}
                                            ></div>
                                        </div>

                                    </div>

                                    <div className="brand-collaboration-modal-status">

                                        <span>Current Status</span>

                                        <span className={`brand-collaboration-status ${getStatusClass(selectedCollaboration.status)}`}>
                                            {selectedCollaboration.status}
                                        </span>

                                    </div>

                                    <div className="brand-collaboration-modal-footer">

                                        <button
                                            type="button"
                                            className="btn btn-outline"
                                            onClick={() =>
                                                setSelectedCollaboration(null)
                                            }
                                        >
                                            Close
                                        </button>

                                        {selectedCollaboration.status !== "Completed" && (

                                            <button
                                                type="button"
                                                className="btn btn-primary"
                                                onClick={() => {
                                                    if (
                                                        window.confirm(
                                                            "Are you sure you want to mark this collaboration as completed?"
                                                        )
                                                    ) {
                                                        updateStatus(
                                                            selectedCollaboration.id,
                                                            "Completed"
                                                        );
                                                    }
                                                }}
                                            >
                                                <i className="fas fa-check"></i>
                                                Mark as Completed
                                            </button>

                                        )}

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

export default BrandCollaborations;
