
import { Link } from "react-router-dom";

function RecentActivity() {

    const activities = [
        {
            id: 1,
            title: "BrandCare Ltd. sent you a collaboration request",
            time: "2 hours ago",
            status: "New",
            icon: "fas fa-user",
            type: "brand"
        },
        {
            id: 2,
            title: "Collaboration completed with Fashion Hub",
            time: "1 day ago",
            status: "Completed",
            icon: "fas fa-handshake",
            type: "collaboration"
        },
        {
            id: 3,
            title: "You earned ₹12,000 from Beauty Brand",
            time: "2 days ago",
            status: "Earnings",
            icon: "fas fa-star",
            type: "earning"
        }
    ];

    return (
        <div className="dashboard-activity-card">

            {/* Header */}
            <div className="dashboard-activity-header">

                <div className="dashboard-activity-title">
                    <i className="fas fa-bolt"></i>
                    <h3>Recent Activity</h3>
                </div>

                <Link
                    to="/creator/activities"
                    className="dashboard-activity-view-all"
                >
                    View All
                    <i className="fas fa-arrow-right"></i>
                </Link>

            </div>

            {/* Activity List */}
            <div className="dashboard-activity-list">

                {activities.map((activity) => (

                    <div
                        className="dashboard-activity-item"
                        key={activity.id}
                    >

                        {/* Activity Icon */}
                        <div className={`dashboard-activity-icon ${activity.type}`}>

                            <i className={activity.icon}></i>

                        </div>

                        {/* Activity Content */}
                        <div className="dashboard-activity-content">

                            <h4>{activity.title}</h4>

                            <span>{activity.time}</span>

                        </div>

                        {/* Status */}
                        <span className={`dashboard-activity-status ${activity.type}`}>
                            {activity.status}
                        </span>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default RecentActivity;
