
import { useState } from "react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import Sidebar from "../../components/dashboard/Sidebar";

function BrandDiscoverCreators() {

    const [searchTerm, setSearchTerm] = useState("");
    const [activePlatform, setActivePlatform] = useState("All");
    const [activeCategory, setActiveCategory] = useState("All");
    const [activeSort, setActiveSort] = useState("Recommended");
    const [shortlisted, setShortlisted] = useState([]);

    // New popup states
    const [selectedCreator, setSelectedCreator] = useState(null);
    const [showInviteModal, setShowInviteModal] = useState(false);
    const [invitedCreator, setInvitedCreator] = useState(null);
    const [invitationSent, setInvitationSent] = useState(false);

    const [inviteForm, setInviteForm] = useState({
        campaign: "",
        platform: "Instagram",
        budget: "",
        deadline: "",
        message: ""
    });

    const creators = [
        {
            id: 1,
            name: "Ananya Sharma",
            username: "@ananya.creates",
            initials: "AS",
            category: "Fashion",
            location: "Mumbai, India",
            platform: "Instagram",
            followers: "125K",
            engagement: "4.8%",
            price: 12000,
            rating: 4.9,
            verified: true,

            bio: "Fashion and lifestyle content creator passionate about styling, fashion trends and creating engaging content for modern audiences.",
            audience: "18-30 Years",
            audienceGender: "68% Female",
            audienceLocation: "India",
            averageViews: "45K",
            totalReach: "110K",
            completedCampaigns: 42,
            services: [
                { name: "Instagram Reel", price: 12000 },
                { name: "Instagram Story", price: 5000 },
                { name: "Instagram Post", price: 8000 }
            ]
        },
        {
            id: 2,
            name: "Rahul Verma",
            username: "@rahul.tech",
            initials: "RV",
            category: "Technology",
            location: "Delhi, India",
            platform: "YouTube",
            followers: "85K",
            engagement: "5.2%",
            price: 18000,
            rating: 4.8,
            verified: true,

            bio: "Technology creator sharing honest product reviews, tech tutorials and the latest technology updates.",
            audience: "18-35 Years",
            audienceGender: "72% Male",
            audienceLocation: "India",
            averageViews: "35K",
            totalReach: "80K",
            completedCampaigns: 35,
            services: [
                { name: "YouTube Integration", price: 18000 },
                { name: "Dedicated Review", price: 25000 },
                { name: "YouTube Shorts", price: 8000 }
            ]
        },
        {
            id: 3,
            name: "Priya Kapoor",
            username: "@priya.beauty",
            initials: "PK",
            category: "Beauty",
            location: "Ludhiana, India",
            platform: "Instagram",
            followers: "210K",
            engagement: "6.1%",
            price: 15000,
            rating: 4.9,
            verified: true,

            bio: "Beauty and skincare influencer creating makeup tutorials, skincare routines and product recommendations.",
            audience: "18-30 Years",
            audienceGender: "85% Female",
            audienceLocation: "India",
            averageViews: "75K",
            totalReach: "190K",
            completedCampaigns: 58,
            services: [
                { name: "Instagram Reel", price: 15000 },
                { name: "Instagram Story", price: 6000 },
                { name: "Product Review", price: 12000 }
            ]
        },
        {
            id: 4,
            name: "Rohan Mehta",
            username: "@rohanfitness",
            initials: "RM",
            category: "Fitness",
            location: "Bangalore, India",
            platform: "YouTube",
            followers: "65K",
            engagement: "4.5%",
            price: 10000,
            rating: 4.7,
            verified: false,

            bio: "Fitness and wellness creator sharing workout routines, nutrition tips and healthy lifestyle inspiration.",
            audience: "20-35 Years",
            audienceGender: "65% Male",
            audienceLocation: "India",
            averageViews: "28K",
            totalReach: "60K",
            completedCampaigns: 26,
            services: [
                { name: "YouTube Video", price: 10000 },
                { name: "YouTube Shorts", price: 5000 },
                { name: "Fitness Promotion", price: 8000 }
            ]
        },
        {
            id: 5,
            name: "Simran Kaur",
            username: "@simran.lifestyle",
            initials: "SK",
            category: "Lifestyle",
            location: "Chandigarh, India",
            platform: "Instagram",
            followers: "95K",
            engagement: "5.8%",
            price: 8500,
            rating: 4.8,
            verified: true,

            bio: "Lifestyle creator sharing everyday experiences, fashion inspiration, travel and relatable lifestyle content.",
            audience: "18-30 Years",
            audienceGender: "70% Female",
            audienceLocation: "India",
            averageViews: "32K",
            totalReach: "90K",
            completedCampaigns: 31,
            services: [
                { name: "Instagram Reel", price: 8500 },
                { name: "Instagram Story", price: 3500 },
                { name: "Instagram Post", price: 6000 }
            ]
        },
        {
            id: 6,
            name: "Arjun Malhotra",
            username: "@arjuncreates",
            initials: "AM",
            category: "Travel",
            location: "Jaipur, India",
            platform: "Facebook",
            followers: "145K",
            engagement: "3.9%",
            price: 11000,
            rating: 4.6,
            verified: false,

            bio: "Travel content creator exploring destinations, local experiences and travel recommendations.",
            audience: "20-40 Years",
            audienceGender: "60% Male",
            audienceLocation: "India",
            averageViews: "48K",
            totalReach: "130K",
            completedCampaigns: 22,
            services: [
                { name: "Facebook Video", price: 11000 },
                { name: "Facebook Post", price: 6000 },
                { name: "Travel Promotion", price: 9000 }
            ]
        },
        {
            id: 7,
            name: "Neha Gupta",
            username: "@nehafashion",
            initials: "NG",
            category: "Fashion",
            location: "Delhi, India",
            platform: "Instagram",
            followers: "180K",
            engagement: "6.5%",
            price: 16000,
            rating: 4.9,
            verified: true,

            bio: "Fashion influencer creating styling inspiration, fashion lookbooks and brand collaborations.",
            audience: "18-30 Years",
            audienceGender: "78% Female",
            audienceLocation: "India",
            averageViews: "68K",
            totalReach: "165K",
            completedCampaigns: 49,
            services: [
                { name: "Instagram Reel", price: 16000 },
                { name: "Instagram Story", price: 7000 },
                { name: "Fashion Lookbook", price: 14000 }
            ]
        }
    ];

    const formatPrice = (price) =>
        `₹${price.toLocaleString("en-IN")}`;

    const toggleShortlist = (id) => {
        setShortlisted((previous) =>
            previous.includes(id)
                ? previous.filter((item) => item !== id)
                : [...previous, id]
        );
    };

    // Open creator profile
    const handleViewProfile = (creator) => {
        setSelectedCreator(creator);
    };

    // Close creator profile
    const closeProfile = () => {
        setSelectedCreator(null);
    };

    // Open invitation popup
    const handleOpenInvite = (creator) => {
        setInvitedCreator(creator);
        setInvitationSent(false);

        setInviteForm({
            campaign: "",
            platform: creator.platform,
            budget: creator.price.toString(),
            deadline: "",
            message: ""
        });

        setShowInviteModal(true);
    };

    // Close invitation popup
    const handleCloseInvite = () => {
        setShowInviteModal(false);
        setInvitedCreator(null);
        setInvitationSent(false);
    };

    // Handle invitation form
    const handleInviteSubmit = (e) => {
        e.preventDefault();

        if (
            !inviteForm.campaign ||
            !inviteForm.budget ||
            !inviteForm.deadline
        ) {
            return;
        }

        setInvitationSent(true);
    };

    // Handle invitation form inputs
    const handleInviteChange = (e) => {
        const { name, value } = e.target;

        setInviteForm((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const filteredCreators = creators
        .filter((creator) => {
            const matchesSearch =
                creator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                creator.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                creator.category.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesPlatform =
                activePlatform === "All" ||
                creator.platform === activePlatform;

            const matchesCategory =
                activeCategory === "All" ||
                creator.category === activeCategory;

            return matchesSearch && matchesPlatform && matchesCategory;
        })
        .sort((a, b) => {
            if (activeSort === "Price: Low to High") {
                return a.price - b.price;
            }

            if (activeSort === "Price: High to Low") {
                return b.price - a.price;
            }

            if (activeSort === "Most Followers") {
                return parseFloat(b.followers) - parseFloat(a.followers);
            }

            if (activeSort === "Highest Rated") {
                return b.rating - a.rating;
            }

            return b.rating - a.rating;
        });

    return (
        <div className="dashboard-layout">

            <Sidebar role="brand" />

            <main className="dashboard-main">

                <DashboardHeader
                    role="brand"
                    userName="Saanjhi Kalam"
                />

                <section className="brand-discover-section">

                    <div className="brand-discover-container">

                        {/* Page Heading */}
                        <div className="brand-discover-heading creator-profile-heading">
                            <div>
                                <h2>Discover Creators</h2>
                                <p>
                                    Find the perfect influencers to grow your brand
                                    and make your next campaign successful.
                                </p>
                            </div>

                            <div className="brand-discover-heading-count">
                                <i className="fas fa-users"></i>
                                <span>{creators.length} Creators Available</span>
                            </div>
                        </div>

                        {/* Overview Stats */}
                        <div className="brand-discover-stats">

                            <div className="brand-discover-stat">
                                <div className="brand-discover-stat-icon">
                                    <i className="fas fa-users"></i>
                                </div>
                                <div>
                                    <span>Total Creators</span>
                                    <h3>2,450+</h3>
                                </div>
                            </div>

                            <div className="brand-discover-stat">
                                <div className="brand-discover-stat-icon">
                                    <i className="fas fa-check-circle"></i>
                                </div>
                                <div>
                                    <span>Verified Creators</span>
                                    <h3>1,280+</h3>
                                </div>
                            </div>

                            <div className="brand-discover-stat">
                                <div className="brand-discover-stat-icon">
                                    <i className="fas fa-star"></i>
                                </div>
                                <div>
                                    <span>Top Rated Creators</span>
                                    <h3>850+</h3>
                                </div>
                            </div>

                            <div className="brand-discover-stat">
                                <div className="brand-discover-stat-icon">
                                    <i className="fas fa-heart"></i>
                                </div>
                                <div>
                                    <span>My Shortlist</span>
                                    <h3>{shortlisted.length.toString().padStart(2, "0")}</h3>
                                </div>
                            </div>

                        </div>

                        {/* Search and Filters */}
                        <div className="brand-discover-filter-section">

                            <div className="brand-discover-search">
                                <i className="fas fa-search"></i>

                                <input
                                    type="text"
                                    placeholder="Search creators by name, username or category..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />

                                {searchTerm && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchTerm("")}
                                    >
                                        <i className="fas fa-times"></i>
                                    </button>
                                )}
                            </div>

                            <div className="brand-discover-filters">

                                <select
                                    value={activePlatform}
                                    onChange={(e) => setActivePlatform(e.target.value)}
                                >
                                    <option value="All">All Platforms</option>
                                    <option value="Instagram">Instagram</option>
                                    <option value="YouTube">YouTube</option>
                                    <option value="Facebook">Facebook</option>
                                </select>

                                <select
                                    value={activeCategory}
                                    onChange={(e) => setActiveCategory(e.target.value)}
                                >
                                    <option value="All">All Categories</option>
                                    <option value="Fashion">Fashion</option>
                                    <option value="Beauty">Beauty</option>
                                    <option value="Technology">Technology</option>
                                    <option value="Fitness">Fitness</option>
                                    <option value="Lifestyle">Lifestyle</option>
                                    <option value="Travel">Travel</option>
                                </select>

                                <select
                                    value={activeSort}
                                    onChange={(e) => setActiveSort(e.target.value)}
                                >
                                    <option>Recommended</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                    <option>Most Followers</option>
                                    <option>Highest Rated</option>
                                </select>

                            </div>

                        </div>

                        {/* Creator Table */}
                        <div className="brand-discover-table-card">

                            <div className="brand-discover-table-header">

                                <div>
                                    <h3>Available Creators</h3>
                                    <p>
                                        Explore and connect with creators for your campaigns.
                                    </p>
                                </div>

                                <span>
                                    Showing {filteredCreators.length} creators
                                </span>

                            </div>

                            <div className="brand-discover-table-wrapper">

                                <table className="brand-discover-table">

                                    <thead>
                                        <tr>
                                            <th>Creator</th>
                                            <th>Category</th>
                                            <th>Platform</th>
                                            <th>Followers</th>
                                            <th>Engagement</th>
                                            <th>Starting Price</th>
                                            <th>Rating</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {filteredCreators.map((creator) => (

                                            <tr key={creator.id}>

                                                <td>
                                                    <div className="brand-discover-creator">

                                                        <div className="brand-discover-avatar">
                                                            {creator.initials}
                                                        </div>

                                                        <div>
                                                            <strong>
                                                                {creator.name}
                                                                {creator.verified && (
                                                                    <i className="fas fa-check-circle brand-discover-verified"></i>
                                                                )}
                                                            </strong>
                                                            <span>{creator.username}</span>
                                                            <small>
                                                                <i className="fas fa-map-marker-alt"></i>
                                                                {creator.location}
                                                            </small>
                                                        </div>

                                                    </div>
                                                </td>

                                                <td>
                                                    <span className="brand-discover-category">
                                                        {creator.category}
                                                    </span>
                                                </td>

                                                <td>
                                                    <span className="brand-discover-platform">
                                                        {creator.platform === "Instagram" && (
                                                            <i className="fab fa-instagram"></i>
                                                        )}

                                                        {creator.platform === "YouTube" && (
                                                            <i className="fab fa-youtube"></i>
                                                        )}

                                                        {creator.platform === "Facebook" && (
                                                            <i className="fab fa-facebook-f"></i>
                                                        )}

                                                        {creator.platform}
                                                    </span>
                                                </td>

                                                <td>
                                                    <strong className="brand-discover-followers">
                                                        {creator.followers}
                                                    </strong>
                                                </td>

                                                <td>
                                                    <span className="brand-discover-engagement">
                                                        {creator.engagement}
                                                    </span>
                                                </td>

                                                <td>
                                                    <strong className="brand-discover-price">
                                                        {formatPrice(creator.price)}
                                                    </strong>
                                                </td>

                                                <td>
                                                    <span className="brand-discover-rating">
                                                        <i className="fas fa-star"></i>
                                                        {creator.rating}
                                                    </span>
                                                </td>

                                                <td>
                                                    <div className="brand-discover-actions">

                                                        <button
                                                            type="button"
                                                            className="brand-discover-view-btn"
                                                            title="View Profile"
                                                            onClick={() => handleViewProfile(creator)}
                                                        >
                                                            <i className="fas fa-eye"></i>
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className={`brand-discover-shortlist-btn ${shortlisted.includes(creator.id)
                                                                ? "saved"
                                                                : ""
                                                                }`}
                                                            title={shortlisted.includes(creator.id) ? "Remove from Shortlist" : "Add to Shortlist"}
                                                            onClick={() => toggleShortlist(creator.id)}
                                                        >
                                                            <i className="fas fa-heart"></i>
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="brand-discover-hire-btn"
                                                            onClick={() => handleOpenInvite(creator)}
                                                        >
                                                            Invite
                                                        </button>

                                                    </div>
                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                                {filteredCreators.length === 0 && (
                                    <div className="brand-discover-empty">
                                        <i className="fas fa-search"></i>
                                        <h4>No creators found</h4>
                                        <p>
                                            Try changing your search or filters.
                                        </p>
                                    </div>
                                )}

                            </div>

                        </div>

                    </div>

                </section>

            </main>

            {/* =====================================
                CREATOR PROFILE POPUP
            ===================================== */}

            {selectedCreator && (
                <div
                    className="brand-creator-modal-overlay"
                    onClick={closeProfile}
                >
                    <div
                        className="brand-creator-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            type="button"
                            className="brand-creator-modal-close"
                            onClick={closeProfile}
                        >
                            <i className="fas fa-times"></i>
                        </button>

                        <div className="brand-creator-profile-header">

                            <div className="brand-creator-profile-avatar">
                                {selectedCreator.initials}
                            </div>

                            <div className="brand-creator-profile-heading">

                                <h2>
                                    {selectedCreator.name}

                                    {selectedCreator.verified && (
                                        <i className="fas fa-check-circle"></i>
                                    )}
                                </h2>

                                <span>{selectedCreator.username}</span>

                                <small>{selectedCreator.category}</small>

                                <p>
                                    <i className="fas fa-map-marker-alt"></i>
                                    {selectedCreator.location}
                                </p>

                            </div>

                        </div>

                        <div className="brand-creator-profile-stats">

                            <div>
                                <span>Followers</span>
                                <strong>{selectedCreator.followers}</strong>
                            </div>

                            <div>
                                <span>Engagement</span>
                                <strong>{selectedCreator.engagement}</strong>
                            </div>

                            <div>
                                <span>Rating</span>
                                <strong>
                                    <i className="fas fa-star"></i>
                                    {selectedCreator.rating}
                                </strong>
                            </div>

                        </div>

                        <div className="brand-creator-profile-block">

                            <h3>About Creator</h3>

                            <p>{selectedCreator.bio}</p>

                        </div>

                        <div className="brand-creator-profile-block">

                            <h3>Social Media Presence</h3>

                            <div className="brand-creator-social-list">

                                <div>
                                    <i className="fab fa-instagram"></i>
                                    <span>
                                        Instagram
                                        <strong>{selectedCreator.followers} Followers</strong>
                                    </span>
                                </div>

                                <div>
                                    <i className="fas fa-chart-line"></i>
                                    <span>
                                        Engagement Rate
                                        <strong>{selectedCreator.engagement}</strong>
                                    </span>
                                </div>

                            </div>

                        </div>

                        <div className="brand-creator-profile-block">

                            <h3>Audience Insights</h3>

                            <div className="brand-creator-audience-grid">

                                <div>
                                    <span>Age Group</span>
                                    <strong>{selectedCreator.audience}</strong>
                                </div>

                                <div>
                                    <span>Gender</span>
                                    <strong>{selectedCreator.audienceGender}</strong>
                                </div>

                                <div>
                                    <span>Top Location</span>
                                    <strong>{selectedCreator.audienceLocation}</strong>
                                </div>

                                <div>
                                    <span>Average Views</span>
                                    <strong>{selectedCreator.averageViews}</strong>
                                </div>

                            </div>

                        </div>

                        <div className="brand-creator-profile-block">

                            <h3>Creator Performance</h3>

                            <div className="brand-creator-performance-grid">

                                <div>
                                    <i className="fas fa-eye"></i>
                                    <strong>{selectedCreator.totalReach}</strong>
                                    <span>Total Reach</span>
                                </div>

                                <div>
                                    <i className="fas fa-handshake"></i>
                                    <strong>{selectedCreator.completedCampaigns}</strong>
                                    <span>Completed Campaigns</span>
                                </div>

                            </div>

                        </div>

                        <div className="brand-creator-profile-block">

                            <h3>Available Services & Pricing</h3>

                            <div className="brand-creator-services-list">

                                {selectedCreator.services.map((service, index) => (
                                    <div key={index}>
                                        <span>{service.name}</span>
                                        <strong>{formatPrice(service.price)}</strong>
                                    </div>
                                ))}

                            </div>

                        </div>

                        <div className="brand-creator-profile-price">

                            <div>
                                <span>Starting Price</span>
                                <strong>{formatPrice(selectedCreator.price)}</strong>
                            </div>

                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() => {
                                    const creator = selectedCreator;
                                    closeProfile();
                                    handleOpenInvite(creator);
                                }}
                            >
                                Invite Creator
                                <i className="fas fa-arrow-right"></i>
                            </button>

                        </div>

                    </div>
                </div>
            )}

            {/* =====================================
                INVITE CREATOR POPUP
            ===================================== */}

            {showInviteModal && invitedCreator && (

                <div
                    className="brand-creator-modal-overlay"
                    onClick={handleCloseInvite}
                >

                    <div
                        className="brand-invite-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            type="button"
                            className="brand-creator-modal-close"
                            onClick={handleCloseInvite}
                        >
                            <i className="fas fa-times"></i>
                        </button>

                        {!invitationSent ? (

                            <>

                                <div className="brand-invite-heading">
                                    <h2>Invite Creator</h2>
                                    <p>
                                        Send a collaboration invitation to your selected creator.
                                    </p>

                                </div>

                                <div className="brand-invite-creator-info">

                                    <div className="brand-invite-avatar">
                                        {invitedCreator.initials}
                                    </div>

                                    <div>
                                        <strong>{invitedCreator.name}</strong>
                                        <span>{invitedCreator.username}</span>
                                    </div>

                                    <span className="brand-invite-category">
                                        {invitedCreator.category}
                                    </span>

                                </div>

                                <form onSubmit={handleInviteSubmit}>
                                    <div className="brand-invite-form-row">
                                        <div className="brand-invite-form-group">

                                            <label htmlFor="campaign">
                                                Select Campaign *
                                            </label>

                                            <select
                                                id="campaign"
                                                name="campaign"
                                                value={inviteForm.campaign}
                                                onChange={handleInviteChange}
                                                required
                                            >
                                                <option value="">Select your campaign</option>
                                                <option value="Summer Fashion Campaign">
                                                    Summer Fashion Campaign
                                                </option>
                                                <option value="Product Launch Promotion">
                                                    Product Launch Promotion
                                                </option>
                                                <option value="Beauty & Lifestyle Promotion">
                                                    Beauty & Lifestyle Promotion
                                                </option>
                                                <option value="New Brand Awareness Campaign">
                                                    New Brand Awareness Campaign
                                                </option>
                                                <option value="Other">Other Campaign</option>
                                            </select>

                                        </div>

                                        <div className="brand-invite-form-group">

                                            <label htmlFor="invitePlatform">
                                                Platform *
                                            </label>

                                            <select
                                                id="invitePlatform"
                                                name="platform"
                                                value={inviteForm.platform}
                                                onChange={handleInviteChange}
                                            >
                                                <option value="Instagram">Instagram</option>
                                                <option value="YouTube">YouTube</option>
                                                <option value="Facebook">Facebook</option>
                                            </select>

                                        </div>
                                    </div>

                                    <div className="brand-invite-form-row">
                                        <div className="brand-invite-form-group">

                                            <label htmlFor="inviteBudget">
                                                Budget (₹) *
                                            </label>

                                            <input
                                                id="inviteBudget"
                                                name="budget"
                                                type="number"
                                                min="1"
                                                value={inviteForm.budget}
                                                onChange={handleInviteChange}
                                                placeholder="Enter budget"
                                                required
                                            />

                                        </div>

                                        <div className="brand-invite-form-group">

                                            <label htmlFor="inviteDeadline">
                                                Campaign Deadline *
                                            </label>

                                            <input
                                                id="inviteDeadline"
                                                name="deadline"
                                                type="date"
                                                min={new Date().toISOString().split("T")[0]}
                                                value={inviteForm.deadline}
                                                onChange={handleInviteChange}
                                                required
                                            />

                                        </div>


                                    </div>


                                    <div className="brand-invite-form-group">

                                        <label htmlFor="inviteMessage">
                                            Message to Creator
                                        </label>

                                        <textarea
                                            id="inviteMessage"
                                            name="message"
                                            value={inviteForm.message}
                                            onChange={handleInviteChange}
                                            placeholder="Describe your campaign and collaboration expectations..."
                                            rows="4"
                                        ></textarea>

                                    </div>

                                    <div className="brand-invite-form-actions">

                                        <button
                                            type="button"
                                            className="brand-invite-cancel"
                                            onClick={handleCloseInvite}
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                        >
                                            Send Invitation
                                            <i className="fas fa-paper-plane"></i>
                                        </button>

                                    </div>

                                </form>

                            </>

                        ) : (

                            <div className="brand-invite-success">

                                <div className="brand-invite-success-icon">
                                    <i className="fas fa-check"></i>
                                </div>

                                <h2>Invitation Prepared!</h2>

                                <p>
                                    Your invitation for <strong>{invitedCreator.name}</strong> has
                                    been prepared successfully.
                                </p>

                                <div className="brand-invite-success-details">

                                    <div>
                                        <span>Campaign</span>
                                        <strong>{inviteForm.campaign}</strong>
                                    </div>

                                    <div>
                                        <span>Creator</span>
                                        <strong>{invitedCreator.name}</strong>
                                    </div>

                                    <div>
                                        <span>Platform</span>
                                        <strong>{inviteForm.platform}</strong>
                                    </div>

                                    <div>
                                        <span>Budget</span>
                                        <strong>
                                            {formatPrice(Number(inviteForm.budget))}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Deadline</span>
                                        <strong>{inviteForm.deadline}</strong>
                                    </div>

                                </div>

                                <p className="brand-invite-demo-note">
                                    <i className="fas fa-info-circle"></i>
                                    Demo mode: This invitation is not yet saved or sent to a real creator.
                                </p>

                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={handleCloseInvite}
                                >
                                    Done
                                    <i className="fas fa-check"></i>
                                </button>

                            </div>

                        )}

                    </div>

                </div>

            )}

        </div>
    );
}

export default BrandDiscoverCreators;
