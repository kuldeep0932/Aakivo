
const campaigns = [
    {
        id: 1,
        name: "Summer Fashion Campaign",
        platform: "Instagram",
        creators: 8,
        budget: "₹25,000",
        spent: "₹15,000",
        progress: 60,
        status: "Active",
        icon: "fab fa-instagram",
    },
    {
        id: 2,
        name: "Product Launch Promotion",
        platform: "YouTube",
        creators: 5,
        budget: "₹40,000",
        spent: "₹20,000",
        progress: 50,
        status: "Active",
        icon: "fab fa-youtube",
    },
    {
        id: 3,
        name: "Beauty & Lifestyle Promotion",
        platform: "Instagram",
        creators: 6,
        budget: "₹30,000",
        spent: "₹12,000",
        progress: 40,
        status: "Pending",
        icon: "fab fa-instagram",
    },
];

function ActiveCampaigns() {
    return (
        <section className="dashboard-campaigns-section">

            <div className="dashboard-section-header">
                <div className="campaign-performance-title"><i className="fas fa-chart-line"></i><h3>Active Campaigns</h3></div>

                <a href="/brand/campaigns" className="gradient-btn">
                    View All <i className="fas fa-arrow-right"></i>
                </a>
            </div>

            <div className="dashboard-campaigns-list">

                {campaigns.map((campaign) => (
                    <div className="dashboard-campaign-item" key={campaign.id}>

                        <div className="dashboard-campaign-info">
                            <div className="dashboard-campaign-icon">
                                <i className={campaign.icon}></i>
                            </div>

                            <div>
                                <h4>{campaign.name}</h4>
                                <span>{campaign.platform} · {campaign.creators} Creators</span>
                            </div>
                        </div>

                        <div className="dashboard-campaign-budget">
                            <span>Budget</span>
                            <strong>{campaign.budget}</strong>
                        </div>

                        <div className="dashboard-campaign-spent">
                            <span>Spent</span>
                            <strong>{campaign.spent}</strong>
                        </div>

                        <div className="dashboard-campaign-progress">
                            <div className="dashboard-campaign-progress-info">
                                <span>Progress</span>
                                <strong>{campaign.progress}%</strong>
                            </div>

                            <div className="dashboard-campaign-progress-bar">
                                <div
                                    style={{ width: `${campaign.progress}%` }}
                                ></div>
                            </div>
                        </div>

                        <span className={`dashboard-campaign-status ${campaign.status.toLowerCase()}`}>
                            {campaign.status}
                        </span>

                    </div>
                ))}

            </div>
        </section>
    );
}

export default ActiveCampaigns;
