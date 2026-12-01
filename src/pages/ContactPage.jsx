import React from "react";
import { useState } from "react";
import contactBg from "../assets/images/contact_banner_bg.png"
import growBusiness from "../assets/images/growBusiness.png"
import BreadcrumbBanner from "../components/layout/BreadcrumbBanner.jsx";
import ContactSection from "../components/layout/ContactSection.jsx"
import FAQSection from "../components/layout/FAQSection.jsx";
import CampaignCTA from "../components/layout/CampaignCTA.jsx";

function ContactPage() {
    return (
        <main className="contactPage">
            <BreadcrumbBanner
                title="Contact Us"
                backgroundImage={contactBg}
                breadcrumbs={[
                    { label: "Home", path: "/" },
                    { label: "Contact" },
                ]}
            />
            <ContactSection />
            <FAQSection />
            <CampaignCTA />
        </main>
    );
}

export default ContactPage;