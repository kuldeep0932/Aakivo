import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/images/aakivo-logo.png";
import login_bg from "../assets/images/login_bg.png";

function Register() {

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const navigate = useNavigate();
    const [role, setRole] = useState("");

    return (
        <section className="login-page">

            <img src={login_bg} alt="Aakivo Background" />

            <div className="login-container register-container">

                {/* Logo */}
                <div className="login-logo">
                    <img src={logo} alt="Aakivo Logo" />
                </div>

                {/* Heading */}
                <div className="login-heading">
                    {/* <h1>
                        Create Your <span>Account</span>
                    </h1> */}

                    <p>Join Aakivo and start your journey today.</p>
                </div>

                {/* Register Form */}
                <div className="login-form-wrapper">

                    <form className="login-form register-form">

                        {/* Register As */}
                        <div className="login-form-group">

                            <label>Register As <span>*</span></label>

                            <div className="login-input-wrapper">
                                <i className="fas fa-users"></i>

                                <select
                                    required
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                >
                                    <option value="" disabled>
                                        Select your role
                                    </option>

                                    <option value="creator">
                                        Register as Creator
                                    </option>

                                    <option value="brand">
                                        Register as Brand
                                    </option>

                                </select>
                            </div>

                        </div>

                        {/* Full Name */}
                        <div className="login-form-group">

                            <label>Full Name <span>*</span></label>

                            <div className="login-input-wrapper">
                                <i className="fas fa-user"></i>

                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>

                        </div>

                        {/* Email */}
                        <div className="login-form-group">

                            <label>Email Address <span>*</span></label>

                            <div className="login-input-wrapper">
                                <i className="far fa-envelope"></i>

                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    required
                                />
                            </div>

                        </div>

                        {/* Password */}
                        <div className="login-form-group">

                            <label>Password <span>*</span></label>

                            <div className="login-input-wrapper">
                                <i className="fas fa-lock"></i>

                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create a password"
                                    required
                                />

                                <i
                                    className={`fas ${showPassword ? "fa-eye" : "fa-eye-slash"} password-toggle`}
                                    onClick={() => setShowPassword(!showPassword)}
                                ></i>
                            </div>

                        </div>

                        {/* Confirm Password */}
                        <div className="login-form-group">

                            <label>Confirm Password <span>*</span></label>

                            <div className="login-input-wrapper">
                                <i className="fas fa-lock"></i>

                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Confirm your password"
                                    required
                                />

                                <i
                                    className={`fas ${showConfirmPassword ? "fa-eye" : "fa-eye-slash"} password-toggle`}
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                ></i>
                            </div>

                        </div>

                        {/* Terms & Conditions */}
                        <div className="login-form-options">

                            <label className="remember-me">
                                <input type="checkbox" required />
                                <span>
                                    I agree to the <a href="/terms-and-conditions">Terms & Conditions</a> and <a href="/privacy-policy">Privacy Policy</a>
                                </span>
                            </label>

                        </div>

                        {/* Create Account Button */}
                        <button
                            type="button"
                            className="login-submit-btn"
                            onClick={() => {
                                if (role === "creator") {
                                    navigate("/profile/creator-profile-setup");
                                }
                                else if (role === "brand") {
                                    navigate("/profile/brand-profile-setup");
                                }
                            }}
                            disabled={!role}
                        >
                            Create Account
                            <i className="fas fa-arrow-right"></i>
                        </button>

                        {/* Divider */}
                        <div className="login-divider">
                            <span></span>
                            <p>OR</p>
                            <span></span>
                        </div>

                        {/* Sign In */}
                        <div className="login-signup">
                            <p>Already have an account?</p>

                            <NavLink
                                to="/login">
                                Sign In
                                <i className="fas fa-arrow-right"></i>
                            </NavLink>
                        </div>

                    </form>

                </div>

            </div>

        </section>
    );
}

export default Register;