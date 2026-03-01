import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual variant -> `btn--{variant}` (default: 'primary') */
  variant?: "primary" | "secondary" | "danger" | "ghost" | "outline";
  /** Size -> `btn--{size}` (default: 'md') */
  size?: "sm" | "md" | "lg";
  /** Full width modifier -> `btn--fullwidth` */
  fullwidth?: boolean;
}

/**
 * Reusable Button
 * - BEM classes: `btn`, `btn--{variant}`, `btn--{size}`, `btn--fullwidth`
 * - Spreads other native `button` props and forwards ref
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      fullwidth = false,
      className = "",
      children,
      ...rest
    },
    ref,
  ) => {
    const classes = [
      "btn",
      `btn--${variant}`,
      `btn--${size}`,
      fullwidth ? "btn--fullwidth" : null,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button ref={ref} className={classes} {...rest}>
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";

export default Button;
