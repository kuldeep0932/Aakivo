
import { useRef, useState } from "react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import Sidebar from "../../components/dashboard/Sidebar";

function CreatorPortfolio() {

    const fileInputRef = useRef(null);

    const [activeCategory, setActiveCategory] = useState("All");
    const [showUploadForm, setShowUploadForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [portfolioItems, setPortfolioItems] = useState([
        {
            id: 1,
            title: "Summer Fashion Collection",
            category: "Images",
            type: "image",
            platform: "Instagram",
            description: "Fashion campaign showcasing summer outfits.",
            date: "Dec 02, 2026",
            image: "",
            icon: "fas fa-tshirt"
        },
        {
            id: 2,
            title: "Lifestyle Morning Routine",
            category: "Videos",
            type: "video",
            platform: "YouTube",
            description: "Lifestyle video featuring daily routines.",
            date: "Nov 28, 2026",
            image: "",
            icon: "fas fa-play"
        },
        {
            id: 3,
            title: "Beauty Product Promotion",
            category: "Collaborations",
            type: "image",
            platform: "Instagram",
            description: "Beauty product promotional collaboration.",
            date: "Nov 24, 2026",
            image: "",
            icon: "fas fa-star"
        },
        {
            id: 4,
            title: "Travel Photography",
            category: "Images",
            type: "image",
            platform: "Instagram",
            description: "Travel photography and destination content.",
            date: "Nov 20, 2026",
            image: "",
            icon: "fas fa-camera"
        },
        {
            id: 5,
            title: "Tech Product Review",
            category: "Videos",
            type: "video",
            platform: "YouTube",
            description: "A detailed technology product review.",
            date: "Nov 15, 2026",
            image: "",
            icon: "fas fa-video"
        },
        {
            id: 6,
            title: "Brand Lifestyle Campaign",
            category: "Collaborations",
            type: "image",
            platform: "Facebook",
            description: "Lifestyle campaign created for a brand.",
            date: "Nov 10, 2026",
            image: "",
            icon: "fas fa-handshake"
        }
    ]);

    const [formData, setFormData] = useState({
        title: "",
        category: "Images",
        platform: "Instagram",
        description: "",
        file: null
    });

    const categories = ["All", "Images", "Videos", "Collaborations"];

    const filteredItems = portfolioItems.filter((item) => {
        return activeCategory === "All" || item.category === activeCategory;
    });

    const stats = [
        {
            title: "Total Projects",
            value: portfolioItems.length,
            icon: "fas fa-folder-open"
        },
        {
            title: "Images",
            value: portfolioItems.filter(item => item.type === "image").length,
            icon: "fas fa-images"
        },
        {
            title: "Videos",
            value: portfolioItems.filter(item => item.type === "video").length,
            icon: "fas fa-video"
        },
        {
            title: "Collaborations",
            value: portfolioItems.filter(item => item.category === "Collaborations").length,
            icon: "fas fa-handshake"
        }
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const isImage = file.type.startsWith("image/");
        const isVideo = file.type.startsWith("video/");

        if (!isImage && !isVideo) {
            alert("Please select an image or video file.");
            return;
        }

        if (file.size > 50 * 1024 * 1024) {
            alert("File size must be 50 MB or less.");
            e.target.value = "";
            return;
        }

        setFormData(prev => ({
            ...prev,
            file,
            category: isVideo ? "Videos" : prev.category === "Videos" ? "Images" : prev.category
        }));
    };

    const resetForm = () => {
        setFormData({
            title: "",
            category: "Images",
            platform: "Instagram",
            description: "",
            file: null
        });

        setEditingId(null);
        setShowUploadForm(false);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const isEditing = editingId !== null;
        const existingItem = portfolioItems.find(item => item.id === editingId);

        const isVideo = formData.file
            ? formData.file.type.startsWith("video/")
            : existingItem?.type === "video";

        const updatedItem = {
            id: isEditing ? editingId : Date.now(),
            title: formData.title,
            category: isVideo ? "Videos" : formData.category,
            type: isVideo ? "video" : "image",
            platform: formData.platform,
            description: formData.description,
            date: isEditing ? existingItem.date : new Date().toLocaleDateString("en-IN"),
            image: formData.file
                ? URL.createObjectURL(formData.file)
                : existingItem?.image || "",
            fileName: formData.file?.name || existingItem?.fileName || "",
            icon: isVideo ? "fas fa-play" : "fas fa-image"
        };

        if (isEditing) {
            setPortfolioItems(prev =>
                prev.map(item => item.id === editingId ? updatedItem : item)
            );
        } else {
            setPortfolioItems(prev => [updatedItem, ...prev]);
        }

        resetForm();
    };

    const handleEdit = (item) => {
        setEditingId(item.id);

        setFormData({
            title: item.title,
            category: item.category,
            platform: item.platform,
            description: item.description,
            file: null
        });

        setShowUploadForm(true);
    };

    const handleDelete = (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this portfolio item?"
        );

        if (!confirmed) return;

        const item = portfolioItems.find(item => item.id === id);

        if (item?.image?.startsWith("blob:")) {
            URL.revokeObjectURL(item.image);
        }

        setPortfolioItems(prev => prev.filter(item => item.id !== id));
    };

    return (
        <div className="dashboard-layout">

            <Sidebar role="creator" />

            <main className="dashboard-main">
                <DashboardHeader
                    role="creator"
                    userName="Kuldeep"
                />

                <div className="creator-portfolio-page">

                    {/* Page Header */}
                    <div className="creator-portfolio-heading">

                        <div>
                            <h2>My Portfolio</h2>
                            <p>
                                Showcase your best work and attract exciting brand collaborations.
                            </p>
                        </div>

                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={() => {
                                resetForm();
                                setShowUploadForm(true);
                            }}
                        >
                            <i className="fas fa-plus"></i>
                            Add New Work
                        </button>

                    </div>


                    {/* Portfolio Statistics */}
                    <div className="creator-portfolio-stats">

                        {stats.map((stat) => (

                            <div className="creator-portfolio-stat-card" key={stat.title}>

                                <div className="creator-portfolio-stat-icon">
                                    <i className={stat.icon}></i>
                                </div>

                                <div>
                                    <p>{stat.title}</p>
                                    <h3>{stat.value}</h3>
                                </div>

                            </div>

                        ))}

                    </div>


                    {/* Portfolio Content */}
                    <section className="creator-portfolio-section">

                        <div className="creator-portfolio-section-heading">

                            <div>
                                <h3>Featured Work</h3>
                                <p>Explore and manage your creative projects.</p>
                            </div>

                            <div className="creator-portfolio-filters">

                                {categories.map((category) => (

                                    <button
                                        key={category}
                                        type="button"
                                        className={activeCategory === category ? "active" : ""}
                                        onClick={() => setActiveCategory(category)}
                                    >
                                        {category}
                                    </button>

                                ))}

                            </div>

                        </div>


                        {/* Portfolio Grid */}
                        <div className="creator-portfolio-grid">

                            {filteredItems.map((item) => (

                                <article className="creator-portfolio-item" key={item.id}>

                                    <div className="creator-portfolio-preview">

                                        {item.image ? (

                                            item.type === "video" ? (
                                                <video src={item.image} controls />
                                            ) : (
                                                <img src={item.image} alt={item.title} />
                                            )

                                        ) : (

                                            <div className="creator-portfolio-placeholder">
                                                <i className={item.icon}></i>
                                                <span>{item.type === "video" ? "Video Preview" : "Image Preview"}</span>
                                            </div>

                                        )}

                                        <span className="creator-portfolio-type">
                                            {item.category}
                                        </span>

                                        <div className="creator-portfolio-item-actions">

                                            <button
                                                type="button"
                                                title="Edit"
                                                onClick={() => handleEdit(item)}
                                            >
                                                <i className="fas fa-pen"></i>
                                            </button>

                                            <button
                                                type="button"
                                                title="Delete"
                                                onClick={() => handleDelete(item.id)}
                                            >
                                                <i className="fas fa-trash"></i>
                                            </button>

                                        </div>

                                    </div>

                                    <div className="creator-portfolio-item-content">

                                        <div className="creator-portfolio-item-meta">
                                            <span>
                                                <i className="fas fa-share-alt"></i>
                                                {item.platform}
                                            </span>

                                            <span>{item.date}</span>
                                        </div>

                                        <h4>{item.title}</h4>

                                        <p>{item.description}</p>

                                    </div>

                                </article>

                            ))}

                        </div>


                        {filteredItems.length === 0 && (

                            <div className="creator-portfolio-empty">
                                <i className="fas fa-folder-open"></i>
                                <h3>No Portfolio Items Found</h3>
                                <p>Add your work to start building your portfolio.</p>
                            </div>

                        )}

                    </section>


                    {/* Upload Modal */}
                    {showUploadForm && (

                        <div
                            className="creator-portfolio-modal-overlay"
                            onClick={resetForm}
                        >

                            <div
                                className="creator-portfolio-modal"
                                onClick={(e) => e.stopPropagation()}
                            >

                                <div className="creator-portfolio-modal-header">

                                    <div>
                                        <h3>{editingId ? "Edit Portfolio Work" : "Add New Work"}</h3>
                                        <p>Upload and showcase your creative content.</p>
                                    </div>

                                    <button type="button" onClick={resetForm}>
                                        <i className="fas fa-times"></i>
                                    </button>

                                </div>


                                <form onSubmit={handleSubmit}>

                                    <div className="creator-portfolio-form-group">

                                        <label>Project Title *</label>

                                        <input
                                            type="text"
                                            name="title"
                                            placeholder="Enter project title"
                                            value={formData.title}
                                            onChange={handleInputChange}
                                            required
                                        />

                                    </div>


                                    <div className="creator-portfolio-form-row">

                                        <div className="creator-portfolio-form-group">

                                            <label>Category *</label>

                                            <select
                                                name="category"
                                                value={formData.category}
                                                onChange={handleInputChange}
                                            >
                                                <option value="Images">Images</option>
                                                <option value="Videos">Videos</option>
                                                <option value="Collaborations">Collaborations</option>
                                            </select>

                                        </div>

                                        <div className="creator-portfolio-form-group">

                                            <label>Platform *</label>

                                            <select
                                                name="platform"
                                                value={formData.platform}
                                                onChange={handleInputChange}
                                            >
                                                <option value="Instagram">Instagram</option>
                                                <option value="YouTube">YouTube</option>
                                                <option value="Facebook">Facebook</option>
                                                <option value="Other">Other</option>
                                            </select>

                                        </div>

                                    </div>


                                    <div className="creator-portfolio-form-group">

                                        <label>Description</label>

                                        <textarea
                                            name="description"
                                            placeholder="Describe your project..."
                                            rows="3"
                                            value={formData.description}
                                            onChange={handleInputChange}
                                        />

                                    </div>


                                    <div className="creator-portfolio-form-group">

                                        <label>Upload Image / Video</label>

                                        <div
                                            className="creator-portfolio-upload-box"
                                            onClick={() => fileInputRef.current?.click()}
                                        >

                                            <i className="fas fa-cloud-upload-alt"></i>

                                            <h4>
                                                {formData.file
                                                    ? formData.file.name
                                                    : "Click to upload your work"}
                                            </h4>

                                            <p>Images or videos up to 50 MB</p>

                                            <input
                                                ref={fileInputRef}
                                                type="file"
                                                accept="image/*,video/*"
                                                onChange={handleFileChange}
                                                hidden
                                            />

                                        </div>

                                    </div>


                                    <div className="creator-portfolio-modal-actions">

                                        <button
                                            type="button"
                                            className="btn btn-outline"
                                            onClick={resetForm}
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                        >
                                            <i className="fas fa-save"></i>
                                            {editingId ? "Save Changes" : "Add to Portfolio"}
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

export default CreatorPortfolio;
