
import { Routes, Route } from "react-router-dom";

// Pages
import Home from "../pages/Home.jsx";
import OurInfluencers from "../pages/OurInfluencers.jsx";
import CreatorProfile from "../pages/CreatorProfile.jsx";
import PricingPage from "../pages/PricingPage.jsx";
import AboutPage from "../pages/AboutPage.jsx";
import ContactPage from "../pages/ContactPage.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";

// Profile setup
import CreatorProfileForm from "../components/profile/CreatorProfileForm.jsx";
// import BrandProfileForm from "../components/profile/BrandProfileForm.jsx";

// Dashboard pages
import CreatorDashboard from "../pages/creator/CreatorDashboard.jsx";
import CreatorDashProfile from "../pages/creator/CreatorDashProfile.jsx"
import BrandDashboard from "../pages/brand/BrandDashboard.jsx";
import CreatorPortfolio from "../pages/creator/CreatorPortfolio.jsx";
import CreatorServices from "../pages/creator/CreatorServices.jsx";
import CreatorRequests from "../pages/creator/CreatorRequests.jsx";
import CreatorCollaborations from "../pages/creator/CreatorCollaborations.jsx";
import CreatorEarnings from "../pages/creator/CreatorEarnings.jsx";
import CreatorSettings from "../pages/creator/CreatorSettings.jsx";
import BrandCompanyProfile from "../pages/brand/BrandCompanyProfile.jsx";
import BrandDiscoverCreators from "../pages/brand/BrandDiscoverCreators.jsx";
import BrandMyCampaigns from "../pages/brand/BrandMyCampaigns.jsx";
import CreateCampaign from "../pages/brand/CreateCampaign.jsx";
import BrandManageCampaign from "../pages/brand/BrandManageCampaign.jsx";
import BrandEditCampaign from "../pages/brand/BrandEditCampaign.jsx";
import BrandRequests from "../pages/brand/BrandRequests.jsx";
import BrandCollaborations from "../pages/brand/BrandCollaborations.jsx";
import BrandPaymentsBilling from "../pages/brand/BrandPaymentsBilling.jsx";

function AppRoutes() {
    
    return (
        <Routes>
            {/* Main pages */}
            <Route path="/" element={<Home />} />
            <Route path="/our-influencers" element={<OurInfluencers />} />
            <Route path="/creator-profile" element={<CreatorProfile />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* Authentication */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Profile setup */}
            <Route
                path="/profile/creator-profile-setup"
                element={<CreatorProfileForm />}
            />

            {/* Uncomment when BrandProfileForm is ready */}
            {/* 
            <Route
                path="/profile/brand-profile-setup"
                element={<BrandProfileForm />}
            />
            */}

            {/* creator dashboard */}
            <Route
                path="/dashboard/creator"
                element={<CreatorDashboard />}
            />
            <Route
                path="/dashboard/creator/profile"
                element={<CreatorDashProfile />}
            />
            <Route
                path="/dashboard/creator/portfolio"
                element={<CreatorPortfolio />}
            />
            <Route
                path="/dashboard/creator/services"
                element={<CreatorServices />}
            />
            <Route
                path="/dashboard/creator/requests"
                element={<CreatorRequests />}
            />
            <Route
                path="/dashboard/creator/collaborations"
                element={<CreatorCollaborations />}
            />
            <Route
                path="/dashboard/creator/earnings"
                element={<CreatorEarnings />}
            />
            <Route
                path="/dashboard/creator/settings"
                element={<CreatorSettings />}
            />

            {/* brand dashboard */}
            <Route
                path="/dashboard/brand"
                element={<BrandDashboard />}
            />
            <Route
                path="/dashboard/brand/company-profile"
                element={<BrandCompanyProfile />}
            />
            <Route
                path="/dashboard/brand/discover-creators"
                element={<BrandDiscoverCreators />}
            />
            <Route
                path="/dashboard/brand/campaigns"
                element={<BrandMyCampaigns />}
            />
            <Route
                path="/dashboard/brand/create-campaign"
                element={<CreateCampaign />}
            />
            <Route
                path="/dashboard/brand/campaigns/:id"
                element={<BrandManageCampaign />}
            />
            <Route
                path="/dashboard/brand/edit-campaign/:id"
                element={<BrandEditCampaign />}
            />
            <Route
                path="/dashboard/brand/requests"
                element={<BrandRequests />}
            />
            <Route
                path="/dashboard/brand/collaborations"
                element={<BrandCollaborations />}
            />
            <Route
                path="/dashboard/brand/payments"
                element={<BrandPaymentsBilling />}
            />
        </Routes>
    );
}

export default AppRoutes;
