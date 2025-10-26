import React from 'react';

const FarmerButton = ({ 
  children, 
  onClick, 
  size = "large",
  variant = "primary",
  type = "button",
  disabled = false,
  className = "",
  ...props
}) => {
  const baseClasses = "rounded-lg font-semibold transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 btn-hover-effect";
  const sizeClasses = {
    large: "px-8 py-4 text-lg min-h-[60px] min-w-[120px] text-lg",
    medium: "px-6 py-3 text-md min-h-[50px] min-w-[100px] text-md", 
    small: "px-4 py-2 text-sm min-h-[40px] min-w-[80px] text-sm"
  };
  const variantClasses = {
    primary: "bg-green-600 hover:bg-green-700 text-white focus:ring-green-500",
    secondary: "bg-yellow-500 hover:bg-yellow-600 text-white focus:ring-yellow-500",
    outline: "bg-white border-2 border-green-600 text-green-600 hover:bg-green-50 focus:ring-green-500",
    danger: "bg-red-600 hover:bg-red-700 text-white focus:ring-red-500"
  };
  const disabledClasses = "opacity-50 cursor-not-allowed transform-none hover:transform-none";

  return (
    <button
      type={type}
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${
        disabled ? disabledClasses : ''
      } ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default FarmerButton;