import { Link } from "react-router-dom";
const collaborations = [
    {
        id: 1,
        brand: "StyleMart",
        initial: "S",
        campaign: "Summer Fashion Reel",
        date: "Dec 05, 2026",
        status: "Confirmed",
    },
    {
        id: 2,
        brand: "TechZone",
        initial: "T",
        campaign: "Tech Tips Video",
        date: "Dec 08, 2026",
        status: "Pending",
    },
    {
        id: 3,
        brand: "BeautyPlus",
        initial: "B",
        campaign: "Skincare Review",
        date: "Dec 10, 2026",
        status: "Review Required",
    },
];

function UpcomingCollaborations() {

    return (
        <div className="dashboard-collaborations-card">

            {/* Header */}
            <div className="dashboard-collaborations-header">

                <div className="dashboard-collaborations-title">
                    <i className="far fa-calendar-alt"></i>
                    <h3>Upcoming Collaborations</h3>
                </div>

                <div className="gradient-btn">
                    <Link to="/creator/collaborations">
                        View All
                        <i className="fas fa-arrow-right"></i>
                    </Link>
                </div>

            </div>


            {/* Collaborations Table */}
            <div className="dashboard-collaborations-table-wrapper">

                <table className="dashboard-collaborations-table">

                    <thead>
                        <tr>
                            <th>Brand</th>
                            <th>Campaign</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {collaborations.map((item) => (

                            <tr key={item.id}>

                                {/* Brand */}
                                <td>
                                    <div className="dashboard-collaboration-brand">

                                        <div className="dashboard-collaboration-avatar">
                                            {item.initial}
                                        </div>

                                        <span>{item.brand}</span>

                                    </div>
                                </td>

                                {/* Campaign */}
                                <td>{item.campaign}</td>

                                {/* Date */}
                                <td>
                                    <div className="dashboard-collaboration-date">
                                        <i className="far fa-calendar-alt"></i>
                                        {item.date}
                                    </div>
                                </td>

                                {/* Status */}
                                <td>
                                    <span className={`dashboard-collaboration-status ${item.status === "Confirmed"
                                            ? "confirmed"
                                            : item.status === "Pending"
                                                ? "pending"
                                                : "review"
                                        }`}>
                                        {item.status}
                                    </span>
                                </td>

                                {/* Action */}
                                <td>
                                    <button
                                        type="button"
                                        className="dashboard-collaboration-action"
                                    >
                                        View Details
                                        <i className="fas fa-arrow-right"></i>
                                    </button>
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default UpcomingCollaborations;
