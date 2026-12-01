
function ContactSection() {
    return (
        <section className="contact-section section">
            <div className="container">

                <div className="contact-wrapper">

                    {/* Left Side - Contact Information */}
                    <div className="contact-info">

                        <span className="contact-label">
                            GET IN TOUCH
                        </span>

                        <h2 className="section-heading">
                            We'd Love to
                            <br />
                            <span>Hear From You</span>
                        </h2>

                        <p className="contact-description">
                            Have a question, suggestion, or partnership
                            opportunity? Our team is here to help you.
                        </p>

                        {/* Email */}
                        <div className="contact-info-card">
                            <div className="contact-info-icon">
                                <i className="fas fa-envelope"></i>
                            </div>

                            <div>
                                <h4>Email Us</h4>
                                <a href="mailto:info@aakivo.com">
                                    info@aakivo.com
                                </a>
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="contact-info-card">
                            <div className="contact-info-icon">
                                <i className="fas fa-phone"></i>
                            </div>

                            <div>
                                <h4>Call Us</h4>
                                <a href="tel:+885629873">
                                    +88 562 9873
                                </a>
                            </div>
                        </div>

                        {/* Address */}
                        <div className="contact-info-card">
                            <div className="contact-info-icon">
                                <i className="fas fa-map-marker-alt"></i>
                            </div>

                            <div>
                                <h4>Our Office</h4>
                                <p>
                                    123 Creative Park, New Delhi,
                                    India - 110001
                                </p>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="contact-social">
                            <h4>Follow Us</h4>

                            <div className="contact-social-links">
                                <a href="#" aria-label="Facebook">
                                    <i className="fab fa-facebook-f"></i>
                                </a>

                                <a href="#" aria-label="LinkedIn">
                                    <i className="fab fa-linkedin-in"></i>
                                </a>

                                <a href="#" aria-label="X">
                                    <i className="fab fa-x-twitter"></i>
                                </a>

                                <a href="#" aria-label="Google">
                                    <i className="fab fa-google-plus-g"></i>
                                </a>

                                <a href="#" aria-label="YouTube">
                                    <i className="fab fa-youtube"></i>
                                </a>
                            </div>
                        </div>

                    </div>


                    {/* Right Side - Contact Form */}
                    <div className="contact-form-wrapper">

                        <span className="contact-label">
                            SEND US A MESSAGE
                        </span>

                        <h2 className="section-heading">
                            Let's Start a
                            <span> Conversation</span>
                        </h2>

                        <p className="contact-form-description">
                            Fill out the form below and we'll get back
                            to you as soon as possible.
                        </p>

                        <form className="contact-form">

                            <div className="contact-form-row">

                                <div className="contact-form-group">
                                    <label htmlFor="contact-name">
                                        Your Name <span>*</span>
                                    </label>

                                    <input
                                        type="text"
                                        id="contact-name"
                                        name="name"
                                        placeholder="Enter your name"
                                        required
                                    />
                                </div>

                                <div className="contact-form-group">
                                    <label htmlFor="contact-email">
                                        Your Email <span>*</span>
                                    </label>

                                    <input
                                        type="email"
                                        id="contact-email"
                                        name="email"
                                        placeholder="Enter your email"
                                        required
                                    />
                                </div>

                            </div>

                            <div className="contact-form-group">
                                <label htmlFor="contact-subject">
                                    Subject <span>*</span>
                                </label>

                                <select
                                    id="contact-subject"
                                    name="subject"
                                    required
                                    defaultValue=""
                                >
                                    <option value="" disabled>
                                        Select a subject
                                    </option>
                                    <option value="general">
                                        General Inquiry
                                    </option>
                                    <option value="collaboration">
                                        Creator Collaboration
                                    </option>
                                    <option value="brand">
                                        Brand Partnership
                                    </option>
                                    <option value="support">
                                        Technical Support
                                    </option>
                                    <option value="other">
                                        Other
                                    </option>
                                </select>
                            </div>

                            <div className="contact-form-group">
                                <label htmlFor="contact-message">
                                    Your Message <span>*</span>
                                </label>

                                <textarea
                                    id="contact-message"
                                    name="message"
                                    rows="5"
                                    placeholder="Type your message here..."
                                    required
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary contact-submit"
                            >
                                <i className="fas fa-paper-plane"></i>
                                Send Message
                            </button>

                        </form>

                    </div>

                </div>

            </div>
        </section>
    );
}

export default ContactSection;