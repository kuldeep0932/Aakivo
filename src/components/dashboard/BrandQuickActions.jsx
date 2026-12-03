
import { Link } from "react-router-dom";

function BrandQuickActions() {

    const actions = [
        {
            id: 1,
            title: "Create Campaign",
            description: "Launch a new campaign for your brand.",
            icon: "fas fa-bullhorn",
            path: "/brand/campaigns/create",
            button: "Create Now",
            style: "purple",
        },
        {
            id: 2,
            title: "Discover Creators",
            description: "Find the perfect influencers for your brand.",
            icon: "fas fa-users",
            path: "/brand/discover-creators",
            button: "Explore Now",
            style: "blue",
        },
        {
            id: 3,
            title: "Manage Requests",
            description: "Review creator applications and invitations.",
            icon: "fas fa-envelope-open-text",
            path: "/brand/requests",
            button: "View Requests",
            style: "orange",
        },
        {
            id: 4,
            title: "View Payments",
            description: "Track your payments and campaign expenses.",
            icon: "fas fa-wallet",
            path: "/brand/payments",
            button: "View Payments",
            style: "green",
        },
    ];

    return (
        <div className = "brand-quick-actions-grid" >

        {
            actions.map((action) => (

                <div
                    className="brand-quick-action-card"
                    key={action.id}
                >

                    <div className={`brand-quick-action-icon ${action.style}`}>
                        <i className={action.icon}></i>
                    </div>

                    <div className="brand-quick-action-content">

                        <h4>{action.title}</h4>

                        <p>{action.description}</p>

                    </div>

                    <Link
                        to={action.path}
                        className="brand-quick-action-link"
                    >
                        {action.button}
                        <i className="fas fa-arrow-right"></i>
                    </Link>

                </div>

            ))
        }

            </div >
    );
}

export default BrandQuickActions;
