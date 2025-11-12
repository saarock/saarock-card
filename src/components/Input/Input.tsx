// Input.tsx
// -----------------------------------------------------------------------------
// This component renders a customizable input field with consistent styling.
// It supports all standard input props via spreading (`...props`) and adapts
// automatically to different contexts like dark/light themes.
// -----------------------------------------------------------------------------

import type React from "react";
import type { InputProps } from "../../types";
import "./Input.css"; 

/**
 * Input Component
 *
 * A reusable input component designed for forms. It ensures a consistent
 * appearance, smooth focus transitions, and rounded corners for a polished UI.
 */
const Input: React.FC<InputProps> = (
  {
    className,
    ...props
  }
) => {
  return (
    <div className="input-wrapper">
      <input className={`input-field ${className}`} {...props} />
    </div>
  );
};

export default Input;
