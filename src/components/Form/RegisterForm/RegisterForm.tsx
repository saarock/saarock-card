import type React from "react";
import { useState, useCallback } from "react";
import { Mail, Lock, Eye, EyeOff, User, Phone, Facebook, Globe } from "lucide-react";
import Input from "../../Input/Input";
import Button from "../../Button/Button";
import type { RegisterFormProps } from "../../../types";
import "./RegisterForm.css"

/**
 * RegisterForm Component
 *
 * A fully responsive registration form component.
 * Handles username, email, phone, password, confirm password.
 * Supports:
 * - Show/hide password
 * - Terms & Privacy acceptance
 * - Error messages
 * - Loading state
 * - Optional social logins (Google, Facebook)
 * 
 * Props:
 * - onSubmit: callback when form is submitted
 * - onOpenTerms: callback for "Terms of Use"
 * - onOpenPrivacy: callback for "Privacy Policy"
 * - onAcceptTerms: callback when terms checkbox changes
 * - onLoginClick: callback for "Already have an account? Login"
 * - socialOptions: enable/disable social buttons
 * - passwordMinLength: minimum password length (default 6)
 * - inputClassName, primaryBtnClassName, iconBtnClassName, formClassName: optional class overrides
 * - inputStyle, primaryBtnStyle, iconBtnStyle, textBtnStyle, labelStyles: optional inline styles
 */
const RegisterForm: React.FC<RegisterFormProps> = ({
  onSubmit,
  onOpenTerms,
  onOpenPrivacy,
  onAcceptTerms,
  formStyle,
  inputStyle,
  labelStyles,
  primaryBtnStyle,
  iconBtnStyle,
  textBtnStyle,
  formClassName,
  inputClassName,
  primaryBtnClassName,
  iconBtnClassName,
  socialOptions,
  onSocialLogin,
  passwordMinLength = 6,
  onLoginClick,
}) => {
  // Form states
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Handle form submission
   * Performs validation for:
   * - required fields
   * - valid email
   * - phone number format
   * - password length
   * - password match
   * - terms acceptance
   * Calls onSubmit prop with form data if valid.
   */
  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setError("");

      if (!username || !email || !phone || !password || !confirmPassword) {
        setError("All fields are required.");
        return;
      }

      if (!/^\S+@\S+\.\S+$/.test(email)) {
        setError("Please enter a valid email address.");
        return;
      }

      if (!/^\d{7,15}$/.test(phone)) {
        setError("Phone number must be between 7 and 15 digits.");
        return;
      }

      if (password.length < passwordMinLength) {
        setError(`Password must be at least ${passwordMinLength} characters.`);
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      if (!acceptedTerms) {
        setError("You must accept the Terms of Use and Privacy Policy.");
        return;
      }

      setIsLoading(true);

      // Call parent onSubmit callback
      onSubmit({ username, email, phone, password });

      // Reset form
      setIsLoading(false);
      setUsername("");
      setEmail("");
      setPhone("");
      setPassword("");
      setConfirmPassword("");
      setAcceptedTerms(false);
    },
    [username, email, phone, password, confirmPassword, acceptedTerms, onSubmit, passwordMinLength]
  );

  return (
    <form
      onSubmit={handleSubmit}
      className={`register-form-wrapper ${formClassName}`} // wrapper class
      style={formStyle} // optional inline styles
    >
      {/* Username Field */}
      <div className="form-group">
        <label htmlFor="username" style={labelStyles}>Username</label>
        <div className="input-wrapper">
          <User className="input-icon" />
          <Input
            id="username"
            type="text"
            placeholder="Your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={inputStyle}
            className={inputClassName}
          />
        </div>
      </div>

      {/* Email Field */}
      <div className="form-group">
        <label htmlFor="email" style={labelStyles}>Email Address</label>
        <div className="input-wrapper">
          <Mail className="input-icon" />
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

      {/* Phone Field */}
      <div className="form-group">
        <label htmlFor="phone" style={labelStyles}>Phone Number</label>
        <div className="input-wrapper">
          <Phone className="input-icon" />
          <Input
            id="phone"
            type="tel"
            placeholder="98xxxxxxxx"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={inputStyle}
            className={inputClassName}
          />
        </div>
      </div>

      {/* Password Field */}
      <div className="form-group">
        <label htmlFor="password" style={labelStyles}>Password</label>
        <div className="input-wrapper">
          <Lock className="input-icon" />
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
            className="password-toggle"
          >
            {showPassword ? <EyeOff /> : <Eye />}
          </Button>
        </div>
      </div>

      {/* Confirm Password Field */}
      <div className="form-group">
        <label htmlFor="confirmPassword" style={labelStyles}>Confirm Password</label>
        <div className="input-wrapper">
          <Lock className="input-icon" />
          <Input
            id="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            style={inputStyle}
            className={inputClassName}
          />
          <Button
            btnType="text"
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="password-toggle"
          >
            {showConfirmPassword ? <EyeOff /> : <Eye />}
          </Button>
        </div>
      </div>

      {/* Terms Checkbox */}
      <div className="terms-wrapper">
        <input
          type="checkbox"
          checked={acceptedTerms}
          onChange={(e) => {
            setAcceptedTerms(e.target.checked);
            onAcceptTerms?.(e.target.checked);
          }}
        />
        <label>
          I accept the{" "}
          <button type="button" onClick={onOpenTerms} style={textBtnStyle}>
            Terms of Use
          </button>{" "}
          &{" "}
          <button type="button" onClick={onOpenPrivacy} style={textBtnStyle}>
            Privacy Policy
          </button>
        </label>
      </div>

      {/* Error Message */}
      {error && <div className="error-message">{error}</div>}

      {/* Submit Button */}
      <Button btnType="primary" type="submit" disabled={isLoading} className={primaryBtnClassName} style={primaryBtnStyle}>
        {isLoading ? "Registering..." : "Create Account"}
      </Button>

      {/* Social Buttons */}
      <div className="social-buttons">
        {socialOptions?.google && (
          <Button btnType="icon" onClick={() => onSocialLogin?.("google")} className={iconBtnClassName} style={iconBtnStyle}>
            <Globe /> Google
          </Button>
        )}
        {socialOptions?.facebook && (
          <Button btnType="icon" onClick={() => onSocialLogin?.("facebook")} className={iconBtnClassName} style={iconBtnStyle}>
            <Facebook /> Facebook
          </Button>
        )}
      </div>

      {/* Already have an account */}
      <div className="login-link">
        Already have an account?{" "}
        <Button btnType="text" type="button" onClick={onLoginClick}>
          Login
        </Button>
      </div>
    </form>
  );
};

export default RegisterForm;
