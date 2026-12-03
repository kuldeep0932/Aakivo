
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

            {/* brand dashboard */}
            <Route
                path="/dashboard/brand"
                element={<BrandDashboard />}
            />
        </Routes>
    );
}

export default AppRoutes;
