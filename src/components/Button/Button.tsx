import React from "react";
import type { ButtonProps } from "../../types";
import "./Button.css";

/**
 * Button Component (Pure CSS)
 *
 * Variants:
 * - primary: Main gradient action button
 * - secondary: Outlined button
 * - icon: Icon button (can include icon + text)
 * - text: Minimal text button
 *
 * @param btnType - Determines the button style variant (default: "primary")
 * @param className - Additional CSS classes
 * @param style - Inline styles
 * @param children - Button content (text and/or icon)
 */
const Button: React.FC<ButtonProps> = ({
  btnType = "primary",
  className = "",
  style,
  children,
  ...props
}) => {
  return (
    <button
      {...props}
      className={`btn ${btnType} ${className}`}
      style={style}
    >
      {children}
    </button>
  );
};

export default Button;
