import Sidebar from "../../components/dashboard/Sidebar.jsx";
import DashboardHeader from "../../components/dashboard/DashboardHeader.jsx";
import StatsCard from "../../components/dashboard/StatsCard.jsx";
import EarningsOverview from "../../components/dashboard/EarningsOverview.jsx";
import RecentActivity from "../../components/dashboard/RecentActivity.jsx";
import UpcomingCollaborations from "../../components/dashboard/UpcomingCollaborations.jsx";
import QuickActions from "../../components/dashboard/QuickActions.jsx";

function CreatorDashboard(
    role = "creator",
    userName = "Kuldeep",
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

            <Sidebar role="creator" />

            <main className="dashboard-main">
                <DashboardHeader
                    role="creator"
                    userName="Kuldeep"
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
                            title="Total Collaborations"
                            value="24"
                            icon="fas fa-handshake"
                            change="12%"
                            changeType="up"
                            description="Compared to last month"
                        />

                        <StatsCard
                            title="Profile Views"
                            value="2,450"
                            icon="fas fa-eye"
                            change="18%"
                            changeType="up"
                            description="Compared to last month"
                        />

                        <StatsCard
                            title="Total Earnings"
                            value="₹45,000"
                            icon="fas fa-wallet"
                            change="8%"
                            changeType="up"
                            description="Compared to last month"
                        />

                        <StatsCard
                            title="Pending Requests"
                            value="08"
                            icon="fas fa-envelope"
                            change="3"
                            changeType="down"
                            description="Requests awaiting response"
                        />

                    </div>

                    <div className="dashboard-main-content">
                        <EarningsOverview />
                        <RecentActivity />
                    </div>

                    <div className="dashboard-bottom-section">

                        <UpcomingCollaborations />
                        <QuickActions />

                    </div>
                </div>
            </main>

        </div>
    );
}

export default CreatorDashboard;