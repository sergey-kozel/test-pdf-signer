import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "success";
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  isLoading = false,
  className = "",
  disabled,
  ...props
}) => {
  const baseStyles = "w-full py-3 px-4 flex justify-center items-center rounded-xl text-white font-medium transition-all active:transform active:scale-95 shadow-lg";
  
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 shadow-blue-500/30 disabled:bg-blue-400",
    success: "bg-green-600 hover:bg-green-700 shadow-green-500/30 disabled:bg-green-400",
  };

  const currentVariant = variants[variant];

  return (
    <button
      disabled={isLoading || disabled}
      className={`${baseStyles} ${currentVariant} ${className} ${
        isLoading || disabled ? "cursor-not-allowed" : ""
      }`}
      {...props}
    >
      {isLoading ? "Processing..." : children}
    </button>
  );
};
