
import { useMemo, useState } from "react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import Sidebar from "../../components/dashboard/Sidebar";
const collaborationData = [
    {
        id: 1,
        brand: "Glow Beauty",
        campaign: "Summer Skincare Campaign",
        platform: "Instagram",
        budget: 12000,
        startDate: "12 Nov 2026",
        deadline: "20 Dec 2026",
        status: "Active",
        progress: 75,
        deliverables: "2 Reels, 3 Stories",
        description:
            "Promote the brand's summer skincare collection through engaging Instagram content.",
    },
    {
        id: 2,
        brand: "Urban Fashion",
        campaign: "Winter Collection",
        platform: "Instagram",
        budget: 8000,
        startDate: "18 Nov 2026",
        deadline: "28 Dec 2026",
        status: "Active",
        progress: 40,
        deliverables: "1 Reel, 2 Posts",
        description:
            "Showcase the latest winter collection with lifestyle and fashion content.",
    },
    {
        id: 3,
        brand: "TechZone",
        campaign: "Product Review",
        platform: "YouTube",
        budget: 15000,
        startDate: "01 Oct 2026",
        deadline: "15 Nov 2026",
        status: "Completed",
        progress: 100,
        deliverables: "1 YouTube Video",
        description:
            "Create an honest product review video highlighting the product's key features.",
    },
    {
        id: 4,
        brand: "FitLife",
        campaign: "Fitness Challenge",
        platform: "Facebook",
        budget: 6000,
        startDate: "22 Nov 2026",
        deadline: "30 Dec 2026",
        status: "Pending",
        progress: 0,
        deliverables: "2 Posts, 2 Stories",
        description:
            "Share fitness challenge content and encourage audience participation.",
    },
    {
        id: 5,
        brand: "Style Avenue",
        campaign: "Festive Fashion Promotion",
        platform: "Instagram",
        budget: 10000,
        startDate: "05 Sep 2026",
        deadline: "25 Sep 2026",
        status: "Cancelled",
        progress: 0,
        deliverables: "1 Reel",
        description: "Festive fashion promotion campaign.",
    },
];

const filters = ["All", "Active", "Pending", "Completed", "Cancelled"];

function CreatorCollaborations() {
    const [collaborations, setCollaborations] = useState(collaborationData);
    const [activeFilter, setActiveFilter] = useState("All");
    const [selectedCollaboration, setSelectedCollaboration] = useState(null);
    const [showSubmitModal, setShowSubmitModal] = useState(false);
    const [submissionLink, setSubmissionLink] = useState("");
    const [submissionNote, setSubmissionNote] = useState("");

    const filteredCollaborations = useMemo(() => {
        if (activeFilter === "All") return collaborations;

        return collaborations.filter(
            (item) => item.status === activeFilter
        );
    }, [activeFilter, collaborations]);

    const stats = [
        {
            title: "Total Collaborations",
            value: collaborations.length,
            icon: "fas fa-handshake",
            color: "purple",
        },
        {
            title: "Active",
            value: collaborations.filter((item) => item.status === "Active").length,
            icon: "fas fa-spinner",
            color: "blue",
        },
        {
            title: "Completed",
            value: collaborations.filter((item) => item.status === "Completed").length,
            icon: "fas fa-check-circle",
            color: "green",
        },
        {
            title: "Pending",
            value: collaborations.filter((item) => item.status === "Pending").length,
            icon: "fas fa-clock",
            color: "orange",
        },
    ];

    const formatPrice = (price) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(price);

    const markAsComplete = (id) => {
        setCollaborations((previous) =>
            previous.map((item) =>
                item.id === id
                    ? { ...item, status: "Completed", progress: 100 }
                    : item
            )
        );

        setSelectedCollaboration(null);
    };

    const openSubmitModal = (collaboration) => {
        setSelectedCollaboration(collaboration);
        setSubmissionLink("");
        setSubmissionNote("");
        setShowSubmitModal(true);
    };

    const handleSubmitWork = (event) => {
        event.preventDefault();

        if (!submissionLink.trim()) return;

        // Demo interaction: replace this with an API submission later.
        setShowSubmitModal(false);
        setSubmissionLink("");
        setSubmissionNote("");
        alert("Your work submission has been recorded in this demo.");
    };

    const getStatusClass = (status) => status.toLowerCase();

    return (
        <div className="dashboard-layout">

            <Sidebar role="creator" />

            <main className="dashboard-main">
                <DashboardHeader
                    role="creator"
                    userName="Kuldeep"
                />
                <div className="creator-collaborations-page">
                    <div className="creator-collaborations-heading creator-profile-heading">
                        <div>
                            <h2>My Collaborations</h2>
                            <p>
                                Manage your brand partnerships and track your campaign progress.
                            </p>
                        </div>

                        <div className="creator-collaborations-heading-icon">
                            <i className="fas fa-handshake"></i>
                        </div>
                    </div>

                    {/* Summary Cards */}
                    <div className="creator-collaborations-stats">
                        {stats.map((stat) => (
                            <div className="creator-collaboration-stat-card" key={stat.title}>
                                <div className={`creator-collaboration-stat-icon ${stat.color}`}>
                                    <i className={stat.icon}></i>
                                </div>

                                <div>
                                    <p>{stat.title}</p>
                                    <h3>{stat.value.toString().padStart(2, "0")}</h3>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Collaboration List */}
                    <section className="creator-collaborations-section">
                        <div className="creator-collaborations-section-header">
                            <div>
                                <h3>Collaboration Overview</h3>
                                <p>Keep track of all your brand partnerships.</p>
                            </div>

                            <span className="creator-collaborations-count">
                                {filteredCollaborations.length} Collaborations
                            </span>
                        </div>

                        {/* Filters */}
                        <div className="creator-collaborations-filters">
                            {filters.map((filter) => (
                                <button
                                    type="button"
                                    key={filter}
                                    className={activeFilter === filter ? "active" : ""}
                                    onClick={() => setActiveFilter(filter)}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>

                        {/* Table */}
                        <div className="creator-requests-table-wrapper">
                            <table className="creator-requests-table">
                                <thead>
                                    <tr>
                                        <th>Brand & Campaign</th>
                                        <th>Platform</th>
                                        <th>Budget</th>
                                        <th>Deadline</th>
                                        <th>Progress</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredCollaborations.map((item) => (
                                        <tr key={item.id}>
                                            <td>
                                                <div className="creator-requests-table-brand">
                                                    <div className="creator-request-brand-avatar">
                                                        {item.brand.charAt(0)}
                                                    </div>

                                                    <div>
                                                        <h4>{item.brand}</h4>
                                                        <p>{item.campaign}</p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td>
                                                <span className="creator-request-platform">
                                                    {item.platform === "Instagram" && (
                                                        <i className="fab fa-instagram"></i>
                                                    )}
                                                    {item.platform === "YouTube" && (
                                                        <i className="fab fa-youtube"></i>
                                                    )}
                                                    {item.platform === "Facebook" && (
                                                        <i className="fab fa-facebook-f"></i>
                                                    )}
                                                    {item.platform}
                                                </span>
                                            </td>

                                            <td>
                                                <strong className="creator-requests-table-budget">
                                                    {formatPrice(item.budget)}
                                                </strong>
                                            </td>

                                            <td>{item.deadline}</td>

                                            <td>
                                                <div className="creator-collaboration-progress">
                                                    <div className="creator-collaboration-progress-info">
                                                        <span>{item.progress}%</span>
                                                    </div>

                                                    <div className="creator-collaboration-progress-track">
                                                        <div
                                                            className="creator-collaboration-progress-fill"
                                                            style={{ width: `${item.progress}%` }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            </td>

                                            <td>
                                                <span
                                                    className={`request-status ${getStatusClass(
                                                        item.status
                                                    )}`}
                                                >
                                                    {item.status}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="creator-requests-table-actions">
                                                    <button
                                                        type="button"
                                                        className="creator-request-view"
                                                        title="View Details"
                                                        aria-label={`View ${item.campaign}`}
                                                        onClick={() =>
                                                            setSelectedCollaboration(item)
                                                        }
                                                    >
                                                        <i className="fas fa-eye"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            {filteredCollaborations.length === 0 && (
                                <div className="creator-collaborations-empty">
                                    <i className="fas fa-folder-open"></i>
                                    <h4>No collaborations found</h4>
                                    <p>There are no collaborations under this filter.</p>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Collaboration Details Modal */}
                    {selectedCollaboration && !showSubmitModal && (
                        <div
                            className="creator-collaboration-modal-overlay"
                            onClick={() => setSelectedCollaboration(null)}
                        >
                            <div
                                className="creator-collaboration-modal"
                                onClick={(event) => event.stopPropagation()}
                            >
                                <div className="creator-collaboration-modal-header">
                                    <div>
                                        <span>COLLABORATION DETAILS</span>
                                        <h3>{selectedCollaboration.brand}</h3>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setSelectedCollaboration(null)}
                                        aria-label="Close details"
                                    >
                                        <i className="fas fa-times"></i>
                                    </button>
                                </div>

                                <h4>{selectedCollaboration.campaign}</h4>
                                <p className="creator-collaboration-modal-description">
                                    {selectedCollaboration.description}
                                </p>

                                <div className="creator-collaboration-details-grid">
                                    <div>
                                        <span>Platform</span>
                                        <strong>{selectedCollaboration.platform}</strong>
                                    </div>
                                    <div>
                                        <span>Campaign Budget</span>
                                        <strong>{formatPrice(selectedCollaboration.budget)}</strong>
                                    </div>
                                    <div>
                                        <span>Start Date</span>
                                        <strong>{selectedCollaboration.startDate}</strong>
                                    </div>
                                    <div>
                                        <span>Deadline</span>
                                        <strong>{selectedCollaboration.deadline}</strong>
                                    </div>
                                    <div>
                                        <span>Deliverables</span>
                                        <strong>{selectedCollaboration.deliverables}</strong>
                                    </div>
                                    <div>
                                        <span>Progress</span>
                                        <strong>{selectedCollaboration.progress}%</strong>
                                    </div>
                                </div>

                                <div className="creator-collaboration-modal-actions">
                                    {selectedCollaboration.status === "Active" && (
                                        <>
                                            <button
                                                type="button"
                                                className="btn btn-outline"
                                                onClick={() => openSubmitModal(selectedCollaboration)}
                                            >
                                                <i className="fas fa-upload"></i> Submit Work
                                            </button>

                                            <button
                                                type="button"
                                                className="btn btn-primary"
                                                onClick={() => markAsComplete(selectedCollaboration.id)}
                                            >
                                                <i className="fas fa-check"></i> Mark Complete
                                            </button>
                                        </>
                                    )}

                                    {selectedCollaboration.status !== "Active" && (
                                        <button
                                            type="button"
                                            className="btn btn-outline"
                                            onClick={() => setSelectedCollaboration(null)}
                                        >
                                            Close
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Submit Work Modal */}
                    {showSubmitModal && (
                        <div
                            className="creator-collaboration-modal-overlay"
                            onClick={() => setShowSubmitModal(false)}
                        >
                            <form
                                className="creator-collaboration-modal creator-collaboration-submit-modal"
                                onSubmit={handleSubmitWork}
                                onClick={(event) => event.stopPropagation()}
                            >
                                <div className="creator-collaboration-modal-header">
                                    <div>
                                        <span>CAMPAIGN DELIVERABLES</span>
                                        <h3>Submit Your Work</h3>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setShowSubmitModal(false)}
                                        aria-label="Close submission"
                                    >
                                        <i className="fas fa-times"></i>
                                    </button>
                                </div>

                                <p>
                                    Submit the content link for{" "}
                                    <strong>{selectedCollaboration?.campaign}</strong>.
                                </p>

                                <label htmlFor="creator-submission-link">Content URL</label>
                                <input
                                    id="creator-submission-link"
                                    type="url"
                                    placeholder="https://..."
                                    value={submissionLink}
                                    onChange={(event) => setSubmissionLink(event.target.value)}
                                    required
                                />

                                <label htmlFor="creator-submission-note">Additional Note</label>
                                <textarea
                                    id="creator-submission-note"
                                    rows="4"
                                    placeholder="Add a message for the brand..."
                                    value={submissionNote}
                                    onChange={(event) => setSubmissionNote(event.target.value)}
                                ></textarea>

                                <button type="submit" className="btn btn-primary">
                                    <i className="fas fa-paper-plane"></i> Submit Deliverable
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

export default CreatorCollaborations;
