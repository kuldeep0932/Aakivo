import { Link } from "react-router-dom";
import BrowserCreator from "../../assets/images/browse-influencer.png"

function BrowseCreator() {
    return (
        <section className="brand-creator-banner">
            <div className="brand-creator-banner-content">
                <h2>
                    Find the Perfect
                    <br />
                    Creators for Your
                    <br />
                    Next Campaign
                </h2>
                <div className=" gradient-btn">
                    <Link
                        to="/brand/discover-creators"
                        className="btn"
                    >
                        Browse Creators
                        <i className="fas fa-arrow-right"></i>
                    </Link>
                </div>
            </div>

            <div className="brand-creator-banner-image">
                <img
                    src={BrowserCreator}
                    alt="Creator holding a megaphone"
                />
            </div>
        </section>
    );
}

export default BrowseCreator;
