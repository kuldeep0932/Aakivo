import { Link } from "react-router-dom";
import CreatorCard from "../layout/CreatorCard";

function BrandRecommendedCreators() {

    const creators = [
        {
            id: 1,
            name: "Ananya Verma",
            category: "Fashion & Lifestyle",
            image: "/images/ananya.png",
            platform: "Instagram",
            platformIcon: "fab fa-instagram",
            followers: "125K",
            engagement: "4.8%",
            location: "Mumbai, India",
        },
        {
            id: 2,
            name: "Priya Mehta",
            category: "Beauty & Fashion",
            image: "/images/priya.jpg",
            platform: "Instagram",
            platformIcon: "fab fa-instagram",
            followers: "85K",
            engagement: "5.2%",
            location: "Delhi, India",
        },
        {
            id: 3,
            name: "Rohan Kapoor",
            category: "Tech & Gadgets",
            image: "/images/rohan.jpg",
            platform: "YouTube",
            platformIcon: "fab fa-youtube",
            followers: "210K",
            engagement: "6.1%",
            location: "Bangalore, India",
        },
    ];

    return (
        <section className="brand-recommended-creators">

            {/* Section Header */}
            <div className="brand-recommended-header">

                <div>
                    <h3>Recommended Creators</h3>
                    <p>Discover creators who match your brand.</p>
                </div>

                <Link
                    to="/brand/discover-creators"
                    className="brand-recommended-view"
                >
                    View All <i className="fas fa-arrow-right"></i>
                </Link>

            </div>


            {/* Creator Grid */}
            <div className="brand-recommended-grid">
                <CreatorCard />

            </div>

        </section>
    );
}

export default BrandRecommendedCreators;
