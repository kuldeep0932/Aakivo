
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import Sidebar from "../../components/dashboard/Sidebar";

function BrandRequests() {
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState("");
    const [activeStatus, setActiveStatus] = useState("All");
    const [selectedRequest, setSelectedRequest] = useState(null);

    const [requests, setRequests] = useState([
        {
            id: 1,
            creatorId: 1,
            creatorName: "Ananya Sharma",
            username: "@ananya.creates",
            avatar: "AS",
            category: "Fashion & Lifestyle",
            followers: "125K",
            engagement: "4.8%",
            platform: "Instagram",
            campaign: "Summer Fashion Campaign",
            budget: 12000,
            date: "08 Dec 2026",
            status: "Pending",
            message:
                "Hello! I would love to collaborate on your summer fashion campaign. My audience is highly interested in fashion and lifestyle content. I can create engaging reels and stories to promote your brand.",
            deliverables: ["2 Instagram Reels", "3 Instagram Stories"],
        },
        {
            id: 2,
            creatorId: 2,
            creatorName: "Rahul Verma",
            username: "@rahul.tech",
            avatar: "RV",
            category: "Technology",
            followers: "85K",
            engagement: "5.2%",
            platform: "YouTube",
            campaign: "Product Launch Promotion",
            budget: 18000,
            date: "06 Dec 2026",
            status: "Accepted",
            message:
                "I am interested in reviewing and promoting your product through a detailed YouTube video. I believe my technology-focused audience would be a good match for this campaign.",
            deliverables: ["1 YouTube Video", "1 Community Post"],
        },
        {
            id: 3,
            creatorId: 3,
            creatorName: "Priya Kapoor",
            username: "@priya.beauty",
            avatar: "PK",
            category: "Beauty & Skincare",
            followers: "210K",
            engagement: "6.1%",
            platform: "Instagram",
            campaign: "Beauty Product Promotion",
            budget: 15000,
            date: "05 Dec 2026",
            status: "Rejected",
            message:
                "I would be happy to collaborate with your brand. I create skincare and beauty content and can introduce your products through an informative reel.",
            deliverables: ["1 Instagram Reel", "2 Instagram Stories"],
        },
        {
            id: 4,
            creatorId: 4,
            creatorName: "Rohan Mehta",
            username: "@rohan.fitness",
            avatar: "RM",
            category: "Fitness",
            followers: "95K",
            engagement: "4.5%",
            platform: "Instagram",
            campaign: "Fitness Awareness Campaign",
            budget: 10000,
            date: "04 Dec 2026",
            status: "Pending",
            message:
                "I would like to be part of your fitness awareness campaign. I can create authentic workout content that connects with my fitness community.",
            deliverables: ["2 Instagram Reels", "2 Instagram Stories"],
        },
        {
            id: 5,
            creatorId: 5,
            creatorName: "Simran Kaur",
            username: "@simran.lifestyle",
            avatar: "SK",
            category: "Lifestyle",
            followers: "68K",
            engagement: "5.7%",
            platform: "Facebook",
            campaign: "Lifestyle Brand Collaboration",
            budget: 8500,
            date: "02 Dec 2026",
            status: "Pending",
            message:
                "I am interested in working with your brand and sharing your products with my lifestyle-focused audience.",
            deliverables: ["1 Facebook Video", "2 Facebook Posts"],
        },
        {
            id: 6,
            creatorId: 6,
            creatorName: "Arjun Malhotra",
            username: "@arjun.digital",
            avatar: "AM",
            category: "Digital Marketing",
            followers: "145K",
            engagement: "5.0%",
            platform: "YouTube",
            campaign: "Product Launch Promotion",
            budget: 22000,
            date: "01 Dec 2026",
            status: "Accepted",
            message:
                "I would love to create a product-focused video explaining the key features and benefits of your launch.",
            deliverables: ["1 YouTube Video", "1 Short Video"],
        },
    ]);

    const formatPrice = (amount) =>
        `₹${Number(amount).toLocaleString("en-IN")}`;

    const filteredRequests = useMemo(() => {
        return requests.filter((request) => {
            const matchesSearch =
                request.creatorName
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase()) ||
                request.username
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase()) ||
                request.campaign
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase());

            const matchesStatus =
                activeStatus === "All" ||
                request.status === activeStatus;

            return matchesSearch && matchesStatus;
        });
    }, [requests, searchTerm, activeStatus]);

    const updateRequestStatus = (requestId, newStatus) => {
        setRequests((previousRequests) =>
            previousRequests.map((request) =>
                request.id === requestId
                    ? { ...request, status: newStatus }
                    : request
            )
        );

        setSelectedRequest((previousRequest) =>
            previousRequest?.id === requestId
                ? { ...previousRequest, status: newStatus }
                : previousRequest
        );
    };

    const handleAccept = (request) => {
        updateRequestStatus(request.id, "Accepted");
    };

    const handleReject = (request) => {
        updateRequestStatus(request.id, "Rejected");
    };

    const closeModal = () => {
        setSelectedRequest(null);
    };

    const totalRequests = requests.length;
    const pendingRequests = requests.filter(
        (request) => request.status === "Pending"
    ).length;
    const acceptedRequests = requests.filter(
        (request) => request.status === "Accepted"
    ).length;
    const rejectedRequests = requests.filter(
        (request) => request.status === "Rejected"
    ).length;

    const getStatusClass = (status) => {
        switch (status) {
            case "Accepted":
                return "brand-request-status accepted";
            case "Rejected":
                return "brand-request-status rejected";
            default:
                return "brand-request-status pending";
        }
    };

    return (
        <div className="dashboard-layout">
            <Sidebar role="brand" />

            <div className="dashboard-main">
                <DashboardHeader
                    role="brand"
                    userName="Saanjhi Kalam"
                />

                <main className="brand-requests-page">
                    {/* Page Heading */}
                    <div className="brand-requests-heading creator-profile-heading">
                        <div>
                            <h2>Creator Requests</h2>
                            <p>
                                Review collaboration requests from creators
                                and manage your brand partnerships.
                            </p>
                        </div>
                    </div>

                    {/* Summary Statistics */}
                    <div className="brand-requests-stats">
                        <div className="brand-request-stat">
                            <div className="brand-request-stat-icon total">
                                <i className="fa-solid fa-envelope"></i>
                            </div>

                            <div>
                                <span>Total Requests</span>
                                <h3>{totalRequests}</h3>
                            </div>
                        </div>

                        <div className="brand-request-stat">
                            <div className="brand-request-stat-icon pending">
                                <i className="fa-regular fa-clock"></i>
                            </div>

                            <div>
                                <span>Pending Requests</span>
                                <h3>{pendingRequests}</h3>
                            </div>
                        </div>

                        <div className="brand-request-stat">
                            <div className="brand-request-stat-icon accepted">
                                <i className="fa-solid fa-check"></i>
                            </div>

                            <div>
                                <span>Accepted Requests</span>
                                <h3>{acceptedRequests}</h3>
                            </div>
                        </div>

                        <div className="brand-request-stat">
                            <div className="brand-request-stat-icon rejected">
                                <i className="fa-solid fa-xmark"></i>
                            </div>

                            <div>
                                <span>Rejected Requests</span>
                                <h3>{rejectedRequests}</h3>
                            </div>
                        </div>
                    </div>

                    {/* Requests Section */}
                    <section className="brand-requests-section">
                        <div className="brand-requests-section-header">
                            <div>
                                <h2>All Requests</h2>
                                <p>
                                    Manage and review creator collaboration
                                    applications.
                                </p>
                            </div>

                            <span className="brand-requests-count">
                                {filteredRequests.length} Requests
                            </span>
                        </div>

                        {/* Search and Filters */}
                        <div className="brand-requests-toolbar">
                            <div className="brand-requests-search">
                                <i className="fa-solid fa-magnifying-glass"></i>

                                <input
                                    type="text"
                                    placeholder="Search creator or campaign..."
                                    value={searchTerm}
                                    onChange={(event) =>
                                        setSearchTerm(event.target.value)
                                    }
                                />
                            </div>

                            <div className="brand-requests-filters">
                                {[
                                    "All",
                                    "Pending",
                                    "Accepted",
                                    "Rejected",
                                ].map((status) => (
                                    <button
                                        key={status}
                                        type="button"
                                        className={
                                            activeStatus === status
                                                ? "brand-request-filter active"
                                                : "brand-request-filter"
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

                        {/* Requests Table */}
                        <div className="brand-requests-table-wrapper">
                            <table className="brand-requests-table">
                                <thead>
                                    <tr>
                                        <th>Creator</th>
                                        <th>Campaign</th>
                                        <th>Platform</th>
                                        <th>Proposed Budget</th>
                                        <th>Request Date</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredRequests.length > 0 ? (
                                        filteredRequests.map((request) => (
                                            <tr key={request.id}>
                                                <td>
                                                    <div className="brand-request-creator">
                                                        <div className="brand-request-avatar">
                                                            {request.avatar}
                                                        </div>

                                                        <div>
                                                            <strong>
                                                                {request.creatorName}
                                                            </strong>
                                                            <span>
                                                                {request.username}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td>
                                                    <span className="brand-request-campaign">
                                                        {request.campaign}
                                                    </span>
                                                </td>

                                                <td>
                                                    <span className="brand-request-platform">
                                                        {request.platform}
                                                    </span>
                                                </td>

                                                <td>
                                                    <strong className="brand-request-budget">
                                                        {formatPrice(request.budget)}
                                                    </strong>
                                                </td>

                                                <td>
                                                    <span className="brand-request-date">
                                                        {request.date}
                                                    </span>
                                                </td>

                                                <td>
                                                    <span className={getStatusClass(request.status)}>
                                                        {request.status}
                                                    </span>
                                                </td>

                                                <td>
                                                    <div className="brand-request-actions">
                                                        <button
                                                            type="button"
                                                            className="brand-request-view-btn"
                                                            title="View Request"
                                                            onClick={() =>
                                                                setSelectedRequest(request)
                                                            }
                                                        >
                                                            <i className="fa-regular fa-eye"></i>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan="7"
                                                className="brand-requests-empty"
                                            >
                                                <i className="fa-regular fa-folder-open"></i>
                                                <strong>No requests found</strong>
                                                <span>
                                                    Try changing your search
                                                    or status filter.
                                                </span>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </main>
            </div>

            {/* Request Details Modal */}
            {selectedRequest && (
                <div
                    className="brand-request-modal-overlay"
                    onClick={closeModal}
                >
                    <div
                        className="brand-request-modal"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="brand-request-modal-header">
                            <div>
                                <span>REQUEST DETAILS</span>
                                <h2>Collaboration Request</h2>
                            </div>

                            <button
                                type="button"
                                className="brand-request-modal-close"
                                onClick={closeModal}
                                aria-label="Close request details"
                            >
                                <i className="fa-solid fa-xmark"></i>
                            </button>
                        </div>

                        {/* Creator Information */}
                        <div className="brand-request-modal-creator">
                            <div className="brand-request-avatar large">
                                {selectedRequest.avatar}
                            </div>

                            <div>
                                <h3>{selectedRequest.creatorName}</h3>
                                <span>{selectedRequest.username}</span>
                                <p>{selectedRequest.category}</p>
                            </div>

                            <span className={getStatusClass(selectedRequest.status)}>
                                {selectedRequest.status}
                            </span>
                        </div>

                        {/* Creator Statistics */}
                        <div className="brand-request-modal-stats">
                            <div>
                                <span>Followers</span>
                                <strong>{selectedRequest.followers}</strong>
                            </div>

                            <div>
                                <span>Engagement Rate</span>
                                <strong>{selectedRequest.engagement}</strong>
                            </div>

                            <div>
                                <span>Platform</span>
                                <strong>{selectedRequest.platform}</strong>
                            </div>
                        </div>

                        {/* Campaign Details */}
                        <div className="brand-request-detail-section">
                            <h4>Campaign Information</h4>

                            <div className="brand-request-detail-grid">
                                <div>
                                    <span>Campaign Name</span>
                                    <strong>{selectedRequest.campaign}</strong>
                                </div>

                                <div>
                                    <span>Proposed Budget</span>
                                    <strong className="brand-request-budget">
                                        {formatPrice(selectedRequest.budget)}
                                    </strong>
                                </div>

                                <div>
                                    <span>Request Date</span>
                                    <strong>{selectedRequest.date}</strong>
                                </div>

                                <div>
                                    <span>Social Platform</span>
                                    <strong>{selectedRequest.platform}</strong>
                                </div>
                            </div>
                        </div>

                        {/* Deliverables */}
                        <div className="brand-request-detail-section">
                            <h4>Proposed Deliverables</h4>

                            <div className="brand-request-deliverables">
                                {selectedRequest.deliverables.map(
                                    (deliverable, index) => (
                                        <span key={index}>
                                            <i className="fa-solid fa-check"></i>
                                            {deliverable}
                                        </span>
                                    )
                                )}
                            </div>
                        </div>

                        {/* Creator Message */}
                        <div className="brand-request-detail-section">
                            <h4>Creator Message</h4>

                            <p className="brand-request-message">
                                {selectedRequest.message}
                            </p>
                        </div>

                        {/* Modal Actions */}
                        <div className="brand-request-modal-footer">
                            <button
                                type="button"
                                className="btn btn-outline"
                                onClick={closeModal}
                            >
                                Close
                            </button>

                            {selectedRequest.status === "Pending" && (
                                <div className="brand-request-decision-actions">
                                    <button
                                        type="button"
                                        className="brand-request-reject-btn"
                                        onClick={() =>
                                            handleReject(selectedRequest)
                                        }
                                    >
                                        <i className="fa-solid fa-xmark"></i>
                                        Reject
                                    </button>

                                    <button
                                        type="button"
                                        className="brand-request-accept-btn"
                                        onClick={() =>
                                            handleAccept(selectedRequest)
                                        }
                                    >
                                        <i className="fa-solid fa-check"></i>
                                        Accept Request
                                    </button>
                                </div>
                            )}

                            {selectedRequest.status === "Accepted" && (
                                <span className="brand-request-result accepted">
                                    <i className="fa-solid fa-check-circle"></i>
                                    Request Accepted
                                </span>
                            )}

                            {selectedRequest.status === "Rejected" && (
                                <span className="brand-request-result rejected">
                                    <i className="fa-solid fa-circle-xmark"></i>
                                    Request Rejected
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default BrandRequests;
