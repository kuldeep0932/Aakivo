import Sidebar from "../../components/dashboard/Sidebar";
import DashboardHeader from "../../components/dashboard/DashboardHeader.jsx";
import StatsCard from "../../components/dashboard/StatsCard.jsx";
import CampaignPerformance from "../../components/dashboard/CampaignPerformance.jsx";
import ActiveCampaigns from "../../components/dashboard/ActiveCampaigns.jsx";
import BrowseCreator from "../../components/dashboard/BrowseCreator.jsx";
import BrandRecentActivity from "../../components/dashboard/BrandRecentActivity.jsx";
import BrandRecommendedCreators from "../../components/dashboard/BrandRecommendedCreators.jsx";
import BrandQuickActions from "../../components/dashboard/BrandQuickActions.jsx";


function BrandDashboard(role = "brand",
    userName = "Saanjhi Kalam",
    profileImage = ""
) {
    const userRole = role === "brand" ? "Brand" : "Creator";

    const initials = userName
        .split(" ")
        .map((name) => name[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    const profilePath = role === "brand"
        ? "/brand/profile"
        : "/creator/profile";
    return (
        <div className="dashboard-layout">

            <Sidebar role="brand" />

            <main className="dashboard-main">
                <DashboardHeader
                    role="brand"
                    userName="Saanjhi Kalam"
                />
                <div className="dashboard_content_dash">
                    <div className="dashboard-header-welcome">

                        <h2>
                            Welcome Back, <span>{userName}!</span>
                        </h2>

                        <p>
                            Here's what's happening with your {userRole.toLowerCase()} account today.
                        </p>

                    </div>
                    <div className="dashboard-stats-grid">

                        <StatsCard
                            title="Total Campaigns"
                            value="18"
                            icon="fas fa-bullhorn"
                            change="12%"
                            changeType="up"
                            description="Compared to last month"
                        />

                        <StatsCard
                            title="Creators Hired"
                            value="35"
                            icon="fas fa-users"
                            change="15%"
                            changeType="up"
                            description="Compared to last month"
                        />

                        <StatsCard
                            title="Active Campaigns"
                            value="06"
                            icon="fas fa-chart-line"
                            description="Currently running"
                        />

                        <StatsCard
                            title="Total Spent"
                            value="₹85,000"
                            icon="fas fa-wallet"
                            change="5%"
                            changeType="up"
                            description="Compared to last month"
                        />

                    </div>
                    <div className="dashboard-main-content">
                        <CampaignPerformance />
                        <BrowseCreator />
                    </div>
                        <BrandQuickActions />
                        <ActiveCampaigns />
                        <BrandRecentActivity />
                        <BrandRecommendedCreators />
                </div>

            </main>

        </div>
    );
}

export default BrandDashboard;