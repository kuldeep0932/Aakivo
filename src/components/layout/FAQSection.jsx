function FAQSection() {

    const faqs = [
        {
            question: "How can I become an influencer on Aakivo?",
            answer: "You can join Aakivo by creating a creator account, completing your profile, adding your social media links, and showcasing your portfolio. Once your profile is ready, brands can discover you and send collaboration requests."
        },
        {
            question: "How do brands connect with creators?",
            answer: "Brands can explore creator profiles, check their audience, engagement, portfolio and collaboration packages. They can then contact creators directly through Aakivo and start a collaboration."
        },
        {
            question: "Is there any fee to join Aakivo?",
            answer: "Creators can get started by registering on Aakivo. Any premium features or paid services will be displayed with their respective pricing before you purchase."
        }
    ];

    return (
        <section className="ak-faq-section section">
            <div className="container">

                {/* Section Heading */}
                <div className="ak-faq-heading">

                    <span className="ak-faq-label">
                        FREQUENTLY ASKED QUESTIONS
                    </span>

                    <h2 className="section-heading">
                        Need Help? <span>Find Answers Here</span>
                    </h2>

                    <p className="section-subtitle">
                        Quick answers to common questions about Aakivo.
                    </p>

                </div>


                {/* FAQ Accordion */}
                <div className="ak-faq-list">

                    {faqs.map((faq, index) => (
                        <details
                            className="ak-faq-item"
                            key={index}
                        >

                            <summary className="ak-faq-question">

                                <span className="ak-faq-icon">
                                    <i className="fas fa-question"></i>
                                </span>

                                <span className="ak-faq-question-text">
                                    {faq.question}
                                </span>

                                <span className="ak-faq-toggle">
                                    <i className="fas fa-plus"></i>
                                </span>

                            </summary>

                            <div className="ak-faq-answer">
                                <p>{faq.answer}</p>
                            </div>

                        </details>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default FAQSection;