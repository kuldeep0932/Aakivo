
import { useState } from "react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import Sidebar from "../../components/dashboard/Sidebar";

function CreatorServices() {

    const [activePlatform, setActivePlatform] = useState("All");
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [services, setServices] = useState([
        {
            id: 1,
            platform: "Instagram",
            title: "Instagram Reel Promotion",
            description: "Promote your brand through engaging Instagram reels.",
            price: 5000,
            deliverables: ["1 Instagram Reel", "Story Mention", "Product Tagging"],
            delivery: "5 Days",
            icon: "fab fa-instagram"
        },
        {
            id: 2,
            platform: "Instagram",
            title: "Instagram Story Promotion",
            description: "Increase brand awareness through Instagram stories.",
            price: 2500,
            deliverables: ["3 Instagram Stories", "Brand Mention", "Clickable Link"],
            delivery: "2 Days",
            icon: "fab fa-instagram"
        },
        {
            id: 3,
            platform: "YouTube",
            title: "YouTube Video Promotion",
            description: "Feature your product in a dedicated YouTube video.",
            price: 12000,
            deliverables: ["Dedicated Video", "Product Review", "Video Description Link"],
            delivery: "7 Days",
            icon: "fab fa-youtube"
        },
        {
            id: 4,
            platform: "Facebook",
            title: "Facebook Post Promotion",
            description: "Reach your target audience through Facebook content.",
            price: 3500,
            deliverables: ["1 Promotional Post", "Product Tagging", "Brand Mention"],
            delivery: "3 Days",
            icon: "fab fa-facebook"
        }
    ]);

    const emptyForm = {
        platform: "Instagram",
        title: "",
        description: "",
        price: "",
        deliverables: "",
        delivery: "5 Days"
    };

    const [formData, setFormData] = useState(emptyForm);

    const platforms = ["All", "Instagram", "YouTube", "Facebook"];

    const filteredServices = activePlatform === "All"
        ? services
        : services.filter(service => service.platform === activePlatform);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const getPlatformIcon = (platform) => {
        const icons = {
            Instagram: "fab fa-instagram",
            YouTube: "fab fa-youtube",
            Facebook: "fab fa-facebook"
        };

        return icons[platform] || "fas fa-bullhorn";
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const serviceData = {
            ...formData,
            id: editingId || Date.now(),
            price: Number(formData.price),
            deliverables: formData.deliverables
                .split(",")
                .map(item => item.trim())
                .filter(Boolean),
            icon: getPlatformIcon(formData.platform)
        };

        if (editingId) {
            setServices(prev =>
                prev.map(service =>
                    service.id === editingId ? serviceData : service
                )
            );
        } else {
            setServices(prev => [...prev, serviceData]);
        }

        setShowForm(false);
        setEditingId(null);
        setFormData(emptyForm);
    };

    const handleEdit = (service) => {
        setEditingId(service.id);

        setFormData({
            platform: service.platform,
            title: service.title,
            description: service.description,
            price: service.price,
            deliverables: service.deliverables.join(", "),
            delivery: service.delivery
        });

        setShowForm(true);
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this service?")) {
            setServices(prev =>
                prev.filter(service => service.id !== id)
            );
        }
    };

    const totalValue = services.reduce(
        (total, service) => total + service.price,
        0
    );

    return (
        <div className="dashboard-layout">

            <Sidebar role="creator" />

            <main className="dashboard-main">
                <DashboardHeader
                    role="creator"
                    userName="Kuldeep"
                />

                <div className="creator-services-page">

                    {/* Page Heading */}
                    <div className="creator-services-heading creator-profile-heading ">
                        <div>
                            <h2>Services & Pricing</h2>
                            <p>
                                Manage your collaboration packages and pricing.
                            </p>
                        </div>

                        <button
                            className="btn btn-primary"
                            onClick={() => {
                                setEditingId(null);
                                setFormData(emptyForm);
                                setShowForm(true);
                            }}
                        >
                            <i className="fas fa-plus"></i>
                            Add New Service
                        </button>
                    </div>

                    {/* Summary */}
                    <div className="creator-services-summary">

                        <div className="creator-services-summary-card">
                            <div className="creator-services-summary-icon">
                                <i className="fas fa-tags"></i>
                            </div>
                            <div>
                                <p>Total Services</p>
                                <h3>{services.length}</h3>
                            </div>
                        </div>

                        <div className="creator-services-summary-card">
                            <div className="creator-services-summary-icon">
                                <i className="fas fa-rupee-sign"></i>
                            </div>
                            <div>
                                <p>Combined Package Value</p>
                                <h3>₹{totalValue.toLocaleString("en-IN")}</h3>
                            </div>
                        </div>

                        <div className="creator-services-summary-card">
                            <div className="creator-services-summary-icon">
                                <i className="fas fa-share-alt"></i>
                            </div>
                            <div>
                                <p>Platforms</p>
                                <h3>
                                    {[...new Set(services.map(s => s.platform))].length}
                                </h3>
                            </div>
                        </div>

                    </div>

                    <section className="creator-requests-section">
                        {/* Platform Filters */}
                        <div className="creator-services-toolbar creator-requests-toolbar">

                            <div>
                                <h3>My Services</h3>
                                <p>Choose a platform to view your packages.</p>
                            </div>

                            <div className="creator-services-filters">
                                {platforms.map(platform => (
                                    <button
                                        key={platform}
                                        className={activePlatform === platform ? "active" : ""}
                                        onClick={() => setActivePlatform(platform)}
                                    >
                                        {platform}
                                    </button>
                                ))}
                            </div>

                        </div>



                        {/* Services Table */}
                        <div className="creator-requests-table-wrapper">

                            {filteredServices.length > 0 ? (
                                <table className="creator-requests-table">

                                    <thead>
                                        <tr>
                                            <th>Platform</th>
                                            <th>Service</th>
                                            <th>Description</th>
                                            <th>Budget</th>
                                            <th>Deliverables</th>
                                            <th>Delivery</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {filteredServices.map(service => (
                                            <tr key={service.id}>

                                                {/* Platform */}
                                                <td>
                                                    <span className="creator-request-platform">
                                                        <i className={service.icon}></i>
                                                        {service.platform}
                                                    </span>
                                                </td>

                                                {/* Service */}
                                                <td>
                                                    <div className="creator-requests-table-campaign">
                                                        <strong>{service.title}</strong>
                                                    </div>
                                                </td>

                                                {/* Description */}
                                                <td>
                                                    <p className="creator-requests-table-description">
                                                        {service.description}
                                                    </p>
                                                </td>

                                                {/* Budget */}
                                                <td>
                                                    <strong className="creator-requests-table-budget">
                                                        ₹{service.price.toLocaleString("en-IN")}
                                                    </strong>
                                                </td>

                                                {/* Deliverables */}
                                                <td>
                                                    <div className="creator-service-table-deliverables">
                                                        {service.deliverables.map((item, index) => (
                                                            <span key={index}>
                                                                <i className="fas fa-check-circle"></i>
                                                                {item}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </td>

                                                {/* Delivery */}
                                                <td>
                                                    <span className="creator-request-platform">
                                                        <i className="far fa-clock"></i>
                                                        {service.delivery}
                                                    </span>
                                                </td>

                                                {/* Actions */}
                                                <td>
                                                    <div className="creator-requests-table-actions">

                                                        <button
                                                            type="button"
                                                            className="creator-request-view"
                                                            onClick={() => handleEdit(service)}
                                                            title="Edit Service"
                                                        >
                                                            <i className="fas fa-edit"></i>
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="creator-request-reject"
                                                            onClick={() => handleDelete(service.id)}
                                                            title="Delete Service"
                                                        >
                                                            <i className="fas fa-trash-alt"></i>
                                                        </button>

                                                    </div>
                                                </td>

                                            </tr>
                                        ))}
                                    </tbody>

                                </table>
                            ) : (
                                <div className="creator-services-empty">
                                    <i className="fas fa-box-open"></i>
                                    <h3>No services found</h3>
                                    <p>Add a service for this platform to get started.</p>
                                </div>
                            )}

                        </div>


                        {/* Service Cards */}
                        {/* <div className="creator-services-grid">

                            {filteredServices.map(service => (

                                <div className="creator-service-card" key={service.id}>

                                    <div className="creator-service-card-top">

                                        <div className="creator-service-platform-icon">
                                            <i className={service.icon}></i>
                                        </div>

                                        <span className="creator-service-platform">
                                            {service.platform}
                                        </span>

                                    </div>

                                    <h3>{service.title}</h3>

                                    <p className="creator-service-description">
                                        {service.description}
                                    </p>

                                    <div className="creator-service-price">
                                        <h2>
                                            ₹{service.price.toLocaleString("en-IN")}
                                        </h2>
                                        <span> / package</span>
                                    </div>

                                    <div className="creator-service-deliverables">

                                        <h4>What's Included</h4>

                                        {service.deliverables.map((item, index) => (
                                            <p key={index}>
                                                <i className="fas fa-check-circle"></i>
                                                {item}
                                            </p>
                                        ))}

                                    </div>

                                    <div className="creator-service-delivery">
                                        <i className="far fa-clock"></i>
                                        Delivery: <strong>{service.delivery}</strong>
                                    </div>

                                    <div className="creator-service-actions">

                                        <button
                                            className="btn btn-outline"
                                            onClick={() => handleEdit(service)}
                                        >
                                            <i className="fas fa-edit"></i>
                                            Edit
                                        </button>

                                        <button
                                            className="creator-service-delete"
                                            onClick={() => handleDelete(service.id)}
                                            aria-label={`Delete ${service.title}`}
                                        >
                                            <i className="fas fa-trash-alt"></i>
                                        </button>

                                    </div>

                                </div>

                            ))}

                            {filteredServices.length === 0 && (
                                <div className="creator-services-empty">
                                    <i className="fas fa-box-open"></i>
                                    <h3>No services found</h3>
                                    <p>Add a service for this platform to get started.</p>
                                </div>
                            )}

                        </div> */}
                    </section>
                    {/* Add / Edit Modal */}
                    {showForm && (
                        <div
                            className="creator-service-modal-overlay"
                            onClick={() => setShowForm(false)}
                        >
                            <div
                                className="creator-service-modal"
                                onClick={e => e.stopPropagation()}
                            >

                                <div className="creator-service-modal-header">
                                    <div>
                                        <h3>
                                            {editingId ? "Edit Service" : "Add New Service"}
                                        </h3>
                                        <p>Enter your collaboration package details.</p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setShowForm(false)}
                                        aria-label="Close"
                                    >
                                        <i className="fas fa-times"></i>
                                    </button>
                                </div>

                                <form onSubmit={handleSubmit}>

                                    <div className="creator-service-form-group">
                                        <label>Platform</label>
                                        <select
                                            name="platform"
                                            value={formData.platform}
                                            onChange={handleChange}
                                        >
                                            <option>Instagram</option>
                                            <option>YouTube</option>
                                            <option>Facebook</option>
                                        </select>
                                    </div>

                                    <div className="creator-service-form-group">
                                        <label>Service Title</label>
                                        <input
                                            name="title"
                                            value={formData.title}
                                            onChange={handleChange}
                                            placeholder="e.g. Instagram Reel Promotion"
                                            required
                                        />
                                    </div>

                                    <div className="creator-service-form-group">
                                        <label>Description</label>
                                        <textarea
                                            name="description"
                                            value={formData.description}
                                            onChange={handleChange}
                                            placeholder="Describe your service..."
                                            rows="3"
                                            required
                                        />
                                    </div>

                                    <div className="creator-service-form-row">

                                        <div className="creator-service-form-group">
                                            <label>Price (₹)</label>
                                            <input
                                                type="number"
                                                name="price"
                                                min="1"
                                                value={formData.price}
                                                onChange={handleChange}
                                                placeholder="5000"
                                                required
                                            />
                                        </div>

                                        <div className="creator-service-form-group">
                                            <label>Delivery Time</label>
                                            <input
                                                name="delivery"
                                                value={formData.delivery}
                                                onChange={handleChange}
                                                placeholder="5 Days"
                                                required
                                            />
                                        </div>

                                    </div>

                                    <div className="creator-service-form-group">
                                        <label>Deliverables</label>
                                        <textarea
                                            name="deliverables"
                                            value={formData.deliverables}
                                            onChange={handleChange}
                                            placeholder="1 Instagram Reel, Story Mention, Product Tagging"
                                            rows="3"
                                            required
                                        />
                                        <small>Separate each deliverable with a comma.</small>
                                    </div>

                                    <div className="creator-service-form-actions">
                                        <button
                                            type="button"
                                            className="btn btn-outline"
                                            onClick={() => setShowForm(false)}
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                        >
                                            {editingId ? "Save Changes" : "Add Service"}
                                        </button>
                                    </div>

                                </form>

                            </div>
                        </div>
                    )}

                </div>

            </main>
        </div>
    );
}

export default CreatorServices;
