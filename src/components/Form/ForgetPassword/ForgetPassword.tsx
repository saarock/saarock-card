/**
 * ForgetPassword Component
 *
 * A modal component that allows users to request a password reset.
 *
 * Props:
 * - isOpen: boolean - controls modal visibility
 * - onClose: function - callback to close the modal
 * - onSubmit: function - callback triggered with email when form is submitted
 * - formStyle: optional string - additional styles for the modal wrapper
 * - inputStyle: optional React.CSSProperties - inline styles for input
 * - inputClassName: optional string - extra class names for input
 * - labelStyles: optional React.CSSProperties - inline styles for label
 * - primaryBtnClassName: optional string - extra class for primary button
 * - iconBtnClassName: optional string - extra class for icon buttons
 */

import type React from "react";
import { useCallback, useState } from "react";
import { Mail, ArrowLeft, Check } from "lucide-react";
import type { ForgotPasswordModalProps } from "../../../types";
import Input from "../../Input/Input";
import Button from "../../Button/Button";
import "./ForgetPassword.css";

const ForgetPassword: React.FC<ForgotPasswordModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  formStyle,
  inputStyle,
  labelStyles,
  primaryBtnClassName,
  iconBtnClassName,
  inputClassName,
}) => {
  // State for input, error message, submission, and loading
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Handles form submission
  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setError("");

      // Basic email validation
      if (!email) {
        setError("Please enter your email address.");
        return;
      }
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        setError("Please enter a valid email address.");
        return;
      }

      setIsLoading(true);
      onSubmit({ email }); // Call parent handler
      setIsSubmitted(true);
      setIsLoading(false);
      handleClose(); // Close modal after submission
    },
    [email]
  );

  // Resets the form and closes modal
  const handleClose = () => {
    setEmail("");
    setError("");
    setIsSubmitted(false);
    onClose();
  };

  // Render nothing if modal is not open
  if (!isOpen) return null;

  return (
    <div className={`fp-modal-wrapper ${formStyle}`}>
      {/* Header */}
      <div className="fp-modal-header">
        <h2 className="fp-modal-title">Reset Password</h2>
        <Button
          btnType="icon"
          onClick={handleClose}
          className={`fp-modal-close-btn ${iconBtnClassName}`}
        >
          ✕
        </Button>
      </div>

      {/* Content */}
      <div className="fp-modal-content">
        {!isSubmitted ? (
          <>
            {/* Instructions */}
            <p className="fp-modal-instructions">
              Enter your email address and we'll send you a link to reset your
              password.
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} className="fp-form">
              <div className="fp-form-group">
                <label
                  htmlFor="reset-email"
                  style={{...labelStyles}}
                  className="fp-form-label"
                >
                  Email Address
                </label>
                <div className="fp-input-wrapper">
                  <Mail className="fp-mail-icon" />
                  <Input
                    id="reset-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClassName}
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="fp-error-box">
                  <p className="fp-error-text">{error}</p>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className={primaryBtnClassName}
              >
                {isLoading ? "Sending..." : "Send Reset Link"}
              </Button>
            </form>

            {/* Back Button */}
            <Button
              btnType="icon"
              onClick={handleClose}
              className={`back-to-login-btn ${iconBtnClassName}`}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Login
            </Button>
          </>
        ) : (
          // Success message
          <div className="fp-success-message">
            <div className="fp-success-icon-wrapper">
              <Check className="fp-success-icon" />
            </div>
            <h3 className="fp-success-title">Check Your Email</h3>
            <p className="fp-success-text">
              We've sent a password reset link to <strong>{email}</strong>
            </p>
            <p className="fp-success-note">Redirecting you back...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgetPassword;
