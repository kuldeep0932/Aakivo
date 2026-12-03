
import { Link } from "react-router-dom";

function QuickActions() {

    const quickActions = [
        {
            title: "Complete Your Profile",
            description: "Make your profile stand out to brands.",
            icon: "fas fa-user-edit",
            path: "/creator/profile",
            button: "Complete Profile"
        },
        {
            title: "Upload Portfolio",
            description: "Showcase your best content and work.",
            icon: "fas fa-images",
            path: "/creator/portfolio",
            button: "Upload Work"
        },
        {
            title: "Manage Services",
            description: "Update your collaboration packages.",
            icon: "fas fa-tags",
            path: "/creator/services",
            button: "Manage Services"
        },
        {
            title: "View Requests",
            description: "Check new brand collaboration requests.",
            icon: "fas fa-envelope",
            path: "/creator/requests",
            button: "View Requests"
        }
    ];

    const opportunities = [
        {
            id: 1,
            brand: "BrandCare Ltd.",
            campaign: "Summer Skincare Promotion",
            category: "Beauty & Lifestyle",
            budget: "₹8,000 - ₹12,000",
            deadline: "Dec 12, 2026",
            icon: "fas fa-spa"
        },
        {
            id: 2,
            brand: "StyleMart",
            campaign: "Winter Fashion Reel",
            category: "Fashion",
            budget: "₹5,000 - ₹9,000",
            deadline: "Dec 15, 2026",
            icon: "fas fa-tshirt"
        },
        {
            id: 3,
            brand: "TechZone",
            campaign: "Product Review Campaign",
            category: "Technology",
            budget: "₹10,000 - ₹15,000",
            deadline: "Dec 18, 2026",
            icon: "fas fa-laptop"
        }
    ];

    return (

        <section className="dashboard-quick-section">

            {/* Quick Actions */}

            <div className="dashboard-quick-actions">

                <div className="dashboard-quick-grid">

                    {quickActions.map((action) => (

                        <div className="dashboard-quick-card" key={action.title}>

                            <div className="dashboard-quick-icon">
                                <i className={action.icon}></i>
                            </div>

                            <h4>{action.title}</h4>

                            <p>{action.description}</p>

                            <Link to={action.path} className="dashboard-quick-link">
                                {action.button}
                                <i className="fas fa-arrow-right"></i>
                            </Link>

                        </div>

                    ))}

                </div>

            </div>


            {/* Recommended Opportunities */}

            <div className="dashboard-opportunities">

                <div className="dashboard-opportunities-header">

                    <div>
                        <h3>Recommended Opportunities</h3>
                        <p>Discover campaigns that match your content.</p>
                    </div>

                    <div className="gradient-btn">
                        <Link to="/creator/opportunities">
                            Explore All
                            <i className="fas fa-arrow-right"></i>
                        </Link>
                    </div>

                </div>


                <div className="dashboard-opportunities-list">

                    {opportunities.map((item) => (

                        <div className="dashboard-opportunity-card" key={item.id}>

                            <div className="dashboard-opportunity-brand">

                                <div className="dashboard-opportunity-icon">
                                    <i className={item.icon}></i>
                                </div>

                                <div>
                                    <h4>{item.brand}</h4>
                                    <span>{item.category}</span>
                                </div>

                            </div>


                            <div className="dashboard-opportunity-info">
                                <h4>{item.campaign}</h4>
                                <p>
                                    <i className="far fa-calendar"></i>
                                    Apply before {item.deadline}
                                </p>
                            </div>


                            <div className="dashboard-opportunity-budget">
                                <span>Estimated Budget</span>
                                <h4>{item.budget}</h4>
                            </div>


                            <Link
                                to={`/creator/opportunities/${item.id}`}
                                className="dashboard-opportunity-view"
                            >
                                View Details
                                <i className="fas fa-arrow-right"></i>
                            </Link>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default QuickActions;
