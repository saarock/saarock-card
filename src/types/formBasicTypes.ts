export interface FormBasicProps {
  /**
   * styles for the primary button types
   */
  primaryBtnStyle?: React.CSSProperties;

  /**
   * styles for the secondary button types
   */
  secondaryBtnStyle?: React.CSSProperties;

  /**
   * styles for the icon button types
   */
  iconBtnStyle?: React.CSSProperties;

  /**
   * styles for the text button types
   */
  textBtnStyle?: React.CSSProperties;

  /**
   * styles for the label
   */
  labelStyles?: React.CSSProperties;

  /**
   * Custom inline styles for the input fields.
   * Allows users to customize the appearance of email/password inputs.
   *
   * @example
   * { height: '3rem', width: '100%' }
   */
  inputStyle?: React.CSSProperties;

  /**
   * inputClassName
   */
  inputClassName?: string;

  /**
   * primary buttonClassName
   */
  primaryBtnClassName?: string;

  /**
   * icon buttonClassName
   */
  iconBtnClassName?: string;

  /**
   * text button className
   */

  textBtnClassName?: string;

  /**
   * formClassName
   */
  formClassName?: string;
}
