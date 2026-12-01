import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/images/aakivo-logo.png";
import login_bg from "../assets/images/login_bg.png";

function Login() {

    const [showPassword, setShowPassword] = useState(false);

    return (
        <section className="login-page">
                    <img src={login_bg} alt="Aakivo Logo" />

            <div className="login-container">

                {/* Logo */}
                <div className="login-logo">
                    <img src={logo} alt="Aakivo Logo" />
                </div>

                {/* Heading */}
                <div className="login-heading">
                    {/* <h1>
                        Welcome Back to <span>Aakivo</span>
                    </h1> */}

                    <p>Sign In To Continue Your Journey</p>

                    {/* <div className="login-heading-line"></div> */}
                </div>

                {/* Login Form */}
                <div className="login-form-wrapper">

                    <form className="login-form">

                        {/* Email */}
                        <div className="login-form-group">

                            <label>Username or Email Address</label>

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

                            <label>Password</label>

                            <div className="login-input-wrapper">
                                <i className="fas fa-lock"></i>

                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    required
                                />

                                <i
                                    className={`fas ${showPassword ? "fa-eye" : "fa-eye-slash"} password-toggle`}
                                    onClick={() => setShowPassword(!showPassword)}
                                ></i>
                            </div>

                        </div>

                        {/* Remember & Forgot */}
                        <div className="login-form-options">

                            <label className="remember-me">
                                <input type="checkbox" />
                                <span>Remember Me</span>
                            </label>

                            <a href="/forgot-password">
                                Forgot Password?
                            </a>

                        </div>

                        {/* Sign In Button */}
                        <button type="submit" className="login-submit-btn">
                            Sign In
                            <i className="fas fa-arrow-right"></i>
                        </button>

                        {/* Divider */}
                        <div className="login-divider">
                            <span></span>
                            <p>OR</p>
                            <span></span>
                        </div>

                        {/* Sign Up */}
                        <div className="login-signup">
                            <p>Don't have an account?</p>

                            <NavLink
                                    to="/register">
                                Sign Up
                                <i className="fas fa-arrow-right"></i>
                            </NavLink>
                        </div>

                    </form>

                </div>

            </div>

        </section>
    );
}

export default Login;