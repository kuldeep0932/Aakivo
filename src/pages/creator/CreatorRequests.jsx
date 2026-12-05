
import { useState } from "react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import Sidebar from "../../components/dashboard/Sidebar";

function CreatorRequests() {

    const [activeFilter, setActiveFilter] = useState("All");
    const [selectedRequest, setSelectedRequest] = useState(null);

    const [requests, setRequests] = useState([
        {
            id: 1,
            brand: "Glow Beauty",
            initials: "GB",
            category: "Beauty & Skincare",
            campaign: "Instagram Reel Promotion",
            platform: "Instagram",
            icon: "fab fa-instagram",
            budget: 8000,
            date: "05 Dec 2026",
            status: "Pending",
            description: "We are looking for a creator to promote our new skincare collection through an engaging Instagram Reel.",
            deliverables: ["1 Instagram Reel", "2 Instagram Stories", "Product tagging"],
        },
        {
            id: 2,
            brand: "Urban Fashion",
            initials: "UF",
            category: "Fashion & Lifestyle",
            campaign: "Winter Collection Promotion",
            platform: "Instagram",
            icon: "fab fa-instagram",
            budget: 12000,
            date: "04 Dec 2026",
            status: "Accepted",
            description: "Promote our latest winter collection with creative fashion content.",
            deliverables: ["1 Instagram Reel", "3 Stories", "Brand mention"],
        },
        {
            id: 3,
            brand: "TechZone India",
            initials: "TZ",
            category: "Technology",
            campaign: "YouTube Product Review",
            platform: "YouTube",
            icon: "fab fa-youtube",
            budget: 15000,
            date: "03 Dec 2026",
            status: "Pending",
            description: "Create an informative product review highlighting our latest technology product.",
            deliverables: ["1 YouTube Video", "Product demonstration", "Video description link"],
        },
        {
            id: 4,
            brand: "FitLife Nutrition",
            initials: "FN",
            category: "Health & Fitness",
            campaign: "Fitness Brand Promotion",
            platform: "Facebook",
            icon: "fab fa-facebook",
            budget: 6500,
            date: "02 Dec 2026",
            status: "Rejected",
            description: "Promote our nutrition products through fitness-focused content.",
            deliverables: ["1 Facebook Video", "1 Promotional Post"],
        },
    ]);

    const filters = ["All", "Pending", "Accepted", "Rejected"];

    const filteredRequests = requests.filter((request) =>
        activeFilter === "All" || request.status === activeFilter
    );

    const updateRequest = (id, status) => {
        setRequests((previous) =>
            previous.map((request) =>
                request.id === id
                    ? { ...request, status }
                    : request
            )
        );

        setSelectedRequest(null);
    };

    const formatPrice = (price) =>
        `₹${price.toLocaleString("en-IN")}`;

    const pendingCount = requests.filter(
        (request) => request.status === "Pending"
    ).length;

    const acceptedCount = requests.filter(
        (request) => request.status === "Accepted"
    ).length;

    return (

        <div className="dashboard-layout">

            <Sidebar role="creator" />

            <main className="dashboard-main">
                <DashboardHeader
                    role="creator"
                    userName="Kuldeep"
                />
                <div className="creator-requests-page">

                    {/* Page Heading */}
                    <div className="creator-requests-heading creator-profile-heading ">

                        <div>
                            <h2>Collaboration Requests</h2>
                            <p>
                                Manage and respond to collaboration opportunities
                                from brands.
                            </p>
                        </div>

                        <div className="creator-requests-total">
                            <i className="fas fa-inbox"></i>
                            {requests.length} Total Requests
                        </div>

                    </div>


                    {/* Summary Cards */}
                    <div className="creator-requests-summary">

                        <div className="creator-request-summary-card">
                            <div className="creator-request-summary-icon purple">
                                <i className="fas fa-envelope"></i>
                            </div>
                            <div>
                                <p>Total Requests</p>
                                <h3>{requests.length.toString().padStart(2, "0")}</h3>
                            </div>
                        </div>

                        <div className="creator-request-summary-card">
                            <div className="creator-request-summary-icon orange">
                                <i className="fas fa-clock"></i>
                            </div>
                            <div>
                                <p>Pending Requests</p>
                                <h3>{pendingCount.toString().padStart(2, "0")}</h3>
                            </div>
                        </div>

                        <div className="creator-request-summary-card">
                            <div className="creator-request-summary-icon green">
                                <i className="fas fa-check-circle"></i>
                            </div>
                            <div>
                                <p>Accepted Requests</p>
                                <h3>{acceptedCount.toString().padStart(2, "0")}</h3>
                            </div>
                        </div>

                    </div>


                    {/* Requests Section */}
                    <section className="creator-requests-section">

                        <div className="creator-requests-toolbar">

                            <div>
                                <h3>Recent Requests</h3>
                                <p>Review your brand collaboration invitations.</p>
                            </div>

                            <div className="creator-requests-filters">

                                {filters.map((filter) => (

                                    <button
                                        key={filter}
                                        type="button"
                                        className={activeFilter === filter ? "active" : ""}
                                        onClick={() => setActiveFilter(filter)}
                                    >
                                        {filter}
                                        {filter === "Pending" && pendingCount > 0 && (
                                            <span>{pendingCount}</span>
                                        )}
                                    </button>

                                ))}

                            </div>

                        </div>


                        {/* Request List */}
                        {/* Request List Table */}
                        <div className="creator-requests-table-wrapper">
                            {filteredRequests.length > 0 ? (
                                <table className="creator-requests-table">
                                    <thead>
                                        <tr>
                                            <th>Brand</th>
                                            <th>Campaign</th>
                                            <th>Platform</th>
                                            <th>Budget</th>
                                            <th>Request Date</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {filteredRequests.map((request) => (
                                            <tr key={request.id}>
                                                <td>
                                                    <div className="creator-requests-table-brand">
                                                        <div className="creator-request-brand-avatar">
                                                            {request.initials}
                                                        </div>

                                                        <div>
                                                            <h4>{request.brand}</h4>
                                                            <p>{request.category}</p>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td>
                                                    <div className="creator-requests-table-campaign">
                                                        <strong>{request.campaign}</strong>
                                                    </div>
                                                </td>

                                                <td>
                                                    <span className="creator-request-platform">
                                                        <i className={request.icon}></i>
                                                        {request.platform}
                                                    </span>
                                                </td>

                                                <td>
                                                    <strong className="creator-requests-table-budget">
                                                        {formatPrice(request.budget)}
                                                    </strong>
                                                </td>

                                                <td>{request.date}</td>

                                                <td>
                                                    <span className={`request-status ${request.status.toLowerCase()}`}>
                                                        {request.status}
                                                    </span>
                                                </td>

                                                <td>
                                                    <div className="creator-requests-table-actions">
                                                        <button
                                                            type="button"
                                                            className="creator-request-view"
                                                            onClick={() => setSelectedRequest(request)}
                                                            title="View Details"
                                                        >
                                                            <i className="fas fa-eye"></i>
                                                        </button>

                                                        {request.status === "Pending" && (
                                                            <>
                                                                <button
                                                                    type="button"
                                                                    className="creator-request-accept"
                                                                    onClick={() => updateRequest(request.id, "Accepted")}
                                                                    title="Accept Request"
                                                                >
                                                                    <i className="fas fa-check"></i>
                                                                </button>

                                                                <button
                                                                    type="button"
                                                                    className="creator-request-reject"
                                                                    onClick={() => updateRequest(request.id, "Rejected")}
                                                                    title="Reject Request"
                                                                >
                                                                    <i className="fas fa-times"></i>
                                                                </button>
                                                            </>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div className="creator-requests-empty">
                                    <i className="fas fa-inbox"></i>
                                    <h3>No {activeFilter.toLowerCase()} requests</h3>
                                    <p>There are currently no requests in this category.</p>
                                </div>
                            )}
                        </div>

                    </section>


                    {/* Request Details Modal */}
                    {selectedRequest && (

                        <div
                            className="creator-request-modal-overlay"
                            onClick={() => setSelectedRequest(null)}
                        >

                            <div
                                className="creator-request-modal"
                                onClick={(event) => event.stopPropagation()}
                            >

                                <div className="creator-request-modal-header">

                                    <div>
                                        <h3>Request Details</h3>
                                        <p>Review the collaboration invitation.</p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setSelectedRequest(null)}
                                        aria-label="Close details"
                                    >
                                        <i className="fas fa-times"></i>
                                    </button>

                                </div>


                                <div className="creator-request-modal-brand">
                                    <div className="creator-request-brand-avatar">
                                        {selectedRequest.initials}
                                    </div>

                                    <div>
                                        <h4>{selectedRequest.brand}</h4>
                                        <p>{selectedRequest.category}</p>
                                    </div>
                                </div>


                                <div className="creator-request-modal-details">

                                    <div>
                                        <span>Campaign</span>
                                        <strong>{selectedRequest.campaign}</strong>
                                    </div>

                                    <div>
                                        <span>Platform</span>
                                        <strong>{selectedRequest.platform}</strong>
                                    </div>

                                    <div>
                                        <span>Offered Budget</span>
                                        <strong>{formatPrice(selectedRequest.budget)}</strong>
                                    </div>

                                    <div>
                                        <span>Request Date</span>
                                        <strong>{selectedRequest.date}</strong>
                                    </div>

                                </div>


                                <div className="creator-request-modal-description">
                                    <h4>Campaign Description</h4>
                                    <p>{selectedRequest.description}</p>
                                </div>


                                <div className="creator-request-modal-deliverables">
                                    <h4>Required Deliverables</h4>

                                    {selectedRequest.deliverables.map((item, index) => (
                                        <p key={index}>
                                            <i className="fas fa-check-circle"></i>
                                            {item}
                                        </p>
                                    ))}

                                </div>


                                {selectedRequest.status === "Pending" ? (

                                    <div className="creator-request-modal-actions">

                                        <button
                                            type="button"
                                            className="btn btn-outline"
                                            onClick={() => updateRequest(selectedRequest.id, "Rejected")}
                                        >
                                            Reject Request
                                        </button>

                                        <button
                                            type="button"
                                            className="btn btn-primary"
                                            onClick={() => updateRequest(selectedRequest.id, "Accepted")}
                                        >
                                            <i className="fas fa-check"></i>
                                            Accept Request
                                        </button>

                                    </div>

                                ) : (

                                    <div className="creator-request-modal-current-status">
                                        Current Status:
                                        <span className={`request-status ${selectedRequest.status.toLowerCase()}`}>
                                            {selectedRequest.status}
                                        </span>
                                    </div>

                                )}

                            </div>

                        </div>

                    )}

                </div>
            </main>
        </div>
    );
}

export default CreatorRequests;
