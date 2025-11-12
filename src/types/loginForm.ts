import type { FormBasicProps } from "./formBasicTypes";

/**
 * Props for the LoginForm component.
 *
 * This interface defines the required props for a fully functional login form.
 * It ensures type safety and clear usage for React/TypeScript projects.
 */
export interface LoginFormProps extends FormBasicProps {
  /**
   * Callback fired when the user submits the login form.
   * Receives an object containing the user's email and password.
   *
   * @param data - Object containing:
   *   - email: The user's email address
   *   - password: The user's password
   */
  onSubmit: (data: { email: string; password: string }) => void;

  /**
   * Callback fired when the user clicks the "Forgot Password" link.
   * Can be used to open a modal, redirect to a reset page, or trigger any recovery flow.
   */
  onForgotPassword: () => void;

  /**
   * Custom inline styles for the login form.
   * This allows users to pass any CSS properties to style the form container.
   *
   * @example
   * { margin: '20px', borderRadius: '10px' }
   */
  formStyle?: React.CSSProperties;

  /**
   * Custom className for input fields. TailwindCSS classes can be passed here.
   */
  inputClassName?: string;

  /**
   * Custom className for the submit button.
   */
  buttonClassName?: string;

  /**
   * Social login options to show specific providers.
   */
  socialOptions?: {
    google?: boolean;
    facebook?: boolean;
    apple?: boolean;
  };

  /**
   * Callback fired when a social login button is clicked.
   *
   * @param provider - One of "google", "facebook", or "apple"
   */
  onSocialLogin?: (provider: "google" | "facebook" | "apple") => void;

  /**
   * Minimum password length for validation.
   */
  passwordMinLength?: number;

  /**
   * Helps to open the register form
   * @returns void
   */
  onRegisterClick?: () => void;
}
