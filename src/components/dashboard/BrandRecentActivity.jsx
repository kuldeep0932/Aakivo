import { Link } from "react-router-dom";

function BrandRecentActivity() {

    const activities = [
        {
            id: 1,
            type: "request",
            icon: "fas fa-user",
            title: "New creator application received",
            description: "Priya Sharma applied for your Summer Fashion Campaign.",
            time: "2 hours ago",
            status: "New",
            statusType: "new",
        },
        {
            id: 2,
            type: "campaign",
            icon: "fas fa-bullhorn",
            title: "Campaign successfully completed",
            description: "Your Product Launch Promotion has been completed.",
            time: "5 hours ago",
            status: "Completed",
            statusType: "completed",
        },
        {
            id: 3,
            type: "payment",
            icon: "fas fa-wallet",
            title: "Payment successfully processed",
            description: "₹12,000 payment sent to your campaign creator.",
            time: "1 day ago",
            status: "Payment",
            statusType: "payment",
        },
        {
            id: 4,
            type: "collaboration",
            icon: "fas fa-handshake",
            title: "New collaboration request",
            description: "A creator has requested to join your campaign.",
            time: "2 days ago",
            status: "Pending",
            statusType: "pending",
        },
    ];

    return (
        <div className="brand-recent-activity">

            {/* Header */}
            <div className="brand-recent-activity-header">

                <div className="brand-recent-activity-title">
                    <i className="fas fa-bolt"></i>
                    <h3>Recent Activity</h3>
                </div>

                <Link to="/brand/requests" className="brand-recent-activity-view">
                    View All <i className="fas fa-arrow-right"></i>
                </Link>

            </div>

            {/* Activity List */}
            <div className="brand-recent-activity-list">

                {activities.map((activity) => (

                    <div
                        className="brand-recent-activity-item"
                        key={activity.id}
                    >

                        <div className={`brand-activity-icon ${activity.type}`}>
                            <i className={activity.icon}></i>
                        </div>

                        <div className="brand-activity-content">

                            <h4>{activity.title}</h4>

                            <p>{activity.description}</p>

                            <span>{activity.time}</span>

                        </div>

                        <span className={`brand-activity-status ${activity.statusType}`}>
                            {activity.status}
                        </span>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default BrandRecentActivity;
