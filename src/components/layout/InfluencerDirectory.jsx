import CreatorCard from "./CreatorCard.jsx"
function InfluencerDirectory() {
    return (
        <section className="influencer-directory-section section">

            <div className="influencer-directory-container container">

                {/* SECTION HEADER */}
                <div className="influencer-directory-header">

                    <div className="influencer-directory-heading">

                        <span className="section-subtitle">
                            Find The Best Influencers
                        </span>

                        <h2>
                            Influencer Marketing Made Easy
                        </h2>

                    </div>


                    {/* SEARCH BAR */}
                    <form className="influencer-search-form">
                        <div className="ak-hero-search">
                            <div className="ak-search-input">
                                <i className="fa-solid fa-magnifying-glass"></i>
                                <input placeholder="Search creators, categories or locations..." type="text" />
                            </div>
                            <div className="gradient-btn">
                                <a href="/discover">Search Creators<i className="fa-solid fa-arrow-right"></i></a>
                            </div>
                        </div>
                    </form>



                </div>


                {/* INFLUENCERS GRID */}
                <div className="influencer-directory-grid">

                    {/* INFLUENCER CARD MAPPING HERE */}
                    <CreatorCard />

                </div>

            </div>

        </section>
    );
}

export default InfluencerDirectory;