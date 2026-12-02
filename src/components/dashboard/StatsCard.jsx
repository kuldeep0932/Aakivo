
function StatsCard({ title, value, icon, change, changeType = "up", description }) {

    return (
        <div className="dashboard-stats-card">

            {/* Card Header */}
            <div className="dashboard-stats-header">

                <div className="dashboard-stats-icon">
                    <i className={icon}></i>
                </div>



            </div>

            {/* Card Content */}
            <div className="dashboard-stats-content">

                <p>{title}</p>

                <h3>{value}
                    {change && (
                        <span className={`dashboard-stats-change ${changeType}`}>
                            <i className={`fas fa-arrow-${changeType === "down" ? "down" : "up"}`}></i>
                            {change}
                        </span>
                    )}
                </h3>

                {description && (
                    <span>{description}</span>
                )}

            </div>

        </div>
    );
}

export default StatsCard;
