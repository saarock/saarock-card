import type React from "react";
import type { FormBasicProps } from "./formBasicTypes";

export interface RegisterFormSubmitPayload {
  username: string;
  email: string;
  phone: string;
  password: string;
}

export interface SocialOptions {
  google?: boolean;
  facebook?: boolean;
  apple?: boolean;
  twitter?: boolean;
}

export interface RegisterFormProps extends FormBasicProps {
  /**
   * Called when the registration form submits successfully
   */
  onSubmit: (data: RegisterFormSubmitPayload) => void;

  /**
   * Social login visibility toggles
   */
  socialOptions?: SocialOptions;

  /**
   * Callback fired when a social login button is clicked
   */
  onSocialLogin?: (
    provider: "google" | "facebook" | "apple" | "twitter"
  ) => void;

  /**
   * Minimum password length
   */
  passwordMinLength?: number;

  /**
   * Custom inline styles for the entire form wrapper
   */
  formStyle?: React.CSSProperties;

  /**
   * Fired when user clicks "Terms of Use"
   * Parent decides how to open modal/page
   */
  onOpenTerms?: () => void;

  /**
   * Fired when user clicks "Privacy Policy"
   * Parent decides how to open modal/page
   */
  onOpenPrivacy?: () => void;

  /**
   * Fired when user checks/unchecks "I accept"
   */
  onAcceptTerms?: (accepted: boolean) => void;

  /**
   *
   * Helps to open the the login form
   */
  onLoginClick?: () => void;
}
