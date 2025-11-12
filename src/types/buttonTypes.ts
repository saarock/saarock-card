/**
 * Type defining the allowed button types.
 * - "primary": Main action button with gradient background by default.
 * - "secondary": Outlined button for less prominent actions.
 * - "icon": button designed to hold an icon with text.
 * - "text": button designed to hold an text or some time icon only with normal styles like text
 */
type ButtonType = "primary" | "secondary" | "icon" | "text";

/**
 * Props for the Button component.
 *
 * Extends all standard HTML button attributes (onClick, disabled, type, etc.)
 * and adds custom props for styling and type control.
 *
 * @property btnType - Optional. Determines the button style variant.
 *                     Defaults to "primary".
 *                     Accepted values: "primary" | "secondary" | "icon".
 */
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  btnType?: ButtonType;
}
