/**
 * LoginForm Component
 *
 * A fully responsive login form with:
 * - Email & Password fields
 * - Show/hide password toggle
 * - Error handling
 * - Loading state
 * - Forgot password link
 * - Social login buttons (Google, Facebook, Apple)
 * - Registration link
 *
 * Props:
 * - onSubmit: callback fired when the form is submitted
 * - onForgotPassword: callback fired when "Forgot password?" is clicked
 * - formStyle: optional inline styles for the form wrapper
 * - inputStyle: optional inline styles for all input fields
 * - socialOptions: optional social login options
 * - onSocialLogin: optional callback for social login clicks
 * - passwordMinLength: optional minimum password length (default 6)
 * - labelStyles: optional inline styles for labels
 * - primaryBtnClassName, iconBtnClassName: optional class overrides
 * - textBtnStyle: optional inline style for text buttons
 * - formClassName, inputClassName: optional class overrides for form and inputs
 * - onRegisterClick: callback fired when "Register" button is clicked
 */

import type React from "react";
import { useState, useCallback } from "react";
import { Mail, Lock, Eye, EyeOff, Globe, Facebook } from "lucide-react";
import type { LoginFormProps } from "../../../types";
import Input from "../../Input/Input";
import Button from "../../Button/Button";
import "./LoginForm.css";

const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit,
  onForgotPassword,
  formStyle,
  inputStyle,
  socialOptions,
  onSocialLogin,
  passwordMinLength = 6,
  labelStyles,
  textBtnStyle,
  formClassName,
  inputClassName,
  primaryBtnClassName,
  iconBtnClassName,
  primaryBtnStyle,
  iconBtnStyle,
  onRegisterClick,
  textBtnClassName,
}) => {
  const [email, setEmail] = useState(""); // Email field
  const [password, setPassword] = useState(""); // Password field
  const [showPassword, setShowPassword] = useState(false); // Toggle password visibility
  const [error, setError] = useState(""); // Validation error
  const [isLoading, setIsLoading] = useState(false); // Loading state

  /**
   * Handle form submission
   * Validates email and password and triggers onSubmit prop if valid
   */
  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setError("");

      // Validate inputs
      if (!email || !password) {
        setError("All fields are required.");
        return;
      }

      if (!/^\S+@\S+\.\S+$/.test(email)) {
        setError("Please enter a valid email address.");
        return;
      }

      if (password.length < passwordMinLength) {
        setError(`Password must be at least ${passwordMinLength} characters.`);
        return;
      }

      setIsLoading(true);

      // Simulate API call (replace with real API call in production)
      setTimeout(() => {
        onSubmit({ email, password });
        setIsLoading(false);
        setEmail("");
        setPassword("");
      }, 1000);
    },
    [email, password, onSubmit, passwordMinLength]
  );

  return (
    <form
      onSubmit={handleSubmit}
      className={`lf-form-wrapper ${formClassName}`}
      style={formStyle}
    >
      {/* Email Field */}
      <div className="lf-form-group">
        <label htmlFor="email" className="lf-form-label" style={labelStyles}>
          Email Address
        </label>
        <div className="lf-input-wrapper">
          <Mail className="lf-input-icon" />
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
            className={inputClassName}
          />
        </div>
      </div>

      {/* Password Field */}
      <div className="lf-form-group">
        <label htmlFor="password" className="lf-form-label" style={labelStyles}>
          Password
        </label>
        <div className="lf-input-wrapper">
          <Lock className="lf-input-icon" />
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
            className={inputClassName}
          />
          <Button
            btnType="text"
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className={`lf-toggle-password-btn ${textBtnClassName}`}
          >
            {showPassword ? (
              <EyeOff className="lf-eye-icon" />
            ) : (
              <Eye className="lf-eye-icon" />
            )}
          </Button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="lf-error-box">
          <p className="lf-error-text">{error}</p>
        </div>
      )}

      {/* Forgot Password */}
      <div className="lf-forgot-password">
        <Button
          btnType="text"
          type="button"
          onClick={onForgotPassword}
          style={textBtnStyle}
          className={`${textBtnClassName}`}
        >
          Forgot password?
        </Button>
      </div>

      {/* Submit Button */}
      <Button
        btnType="primary"
        type="submit"
        disabled={isLoading}
        className={primaryBtnClassName}
        style={primaryBtnStyle}
      >
        {isLoading ? "Signing in..." : "Sign In"}
      </Button>

      {/* Social Login Buttons */}
      <div className="lf-social-buttons">
        {socialOptions?.google && (
          <Button
            btnType="icon"
            type="button"
            onClick={() => onSocialLogin?.("google")}
            className={iconBtnClassName}
            style={iconBtnStyle}
          >
            <Globe className="lf-social-icon" /> Google
          </Button>
        )}
        {socialOptions?.facebook && (
          <Button
            btnType="icon"
            type="button"
            onClick={() => onSocialLogin?.("facebook")}
            className={iconBtnClassName}
            style={iconBtnStyle}
          >
            <Facebook className="lf-social-icon" /> Facebook
          </Button>
        )}
        {socialOptions?.apple && (
          <Button
            btnType="icon"
            type="button"
            onClick={() => onSocialLogin?.("apple")}
            className={iconBtnClassName}
            style={iconBtnStyle}
          >
            <Lock className="lf-social-icon" /> Apple
          </Button>
        )}
      </div>

      {/* Register Section */}
      <div className="lf-register-section">
        <p>
          Don't have an account?{" "}
          <Button
            btnType="text"
            type="button"
            onClick={onRegisterClick}
            className={`${textBtnClassName}`}
          >
            Register
          </Button>
        </p>
      </div>
    </form>
  );
};

export default LoginForm;
