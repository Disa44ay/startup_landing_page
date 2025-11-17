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
    "inline-flex items-center justify-center rounded-lg font-semibold focus:outline-none focus:ring-2";
  const variants = {
    primary: "px-4 py-2 bg-accent text-white focus:ring-accent",
    ghost: "px-3 py-1 border border-gray-700 text-gray-100 focus:ring-gray-400",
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
  variant: PropTypes.oneOf(["primary", "ghost"]),
  className: PropTypes.string,
};
