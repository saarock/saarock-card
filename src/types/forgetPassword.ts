import type { FormBasicProps } from "./formBasicTypes";

export interface ForgotPasswordModalProps extends FormBasicProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { email: string }) => void;

  /**
   * Custom inline styles for the login form.
   * This allows users to pass any custom CSS properties.
   *
   * @example
   * { margin: '20px', borderRadius: '10px' }
   */
  formStyle?: React.CSSProperties;

  /**
   * Custom inline styles for the Input field
   * This allows users to pass any custom CSS properties
   *
   * @examples
   * {height: '3rem', with: '10rem'}
   */



}
