import React from "react";
import PropTypes from "prop-types";

export default function Button({
  children,
  onClick,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-lg font-semibold transition transform focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    primary:
      "px-5 py-3 bg-accent text-white hover:scale-[1.01] focus:ring-accent",
    ghost:
      "px-4 py-2 border border-gray-700 text-gray-100 hover:bg-white/2 focus:ring-gray-400",
    secondary:
      "px-4 py-2 bg-surface text-gray-100 hover:bg-surface/80 focus:ring-accent-2",
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${base} ${
        variants[variant] ?? variants.primary
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

Button.propTypes = {
  children: PropTypes.node,
  onClick: PropTypes.func,
  variant: PropTypes.oneOf(["primary", "ghost", "secondary"]),
  className: PropTypes.string,
};
