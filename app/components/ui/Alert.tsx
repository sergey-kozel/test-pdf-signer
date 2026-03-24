import React from "react";

interface AlertProps {
  type: "success" | "error";
  children: React.ReactNode;
}

export const Alert: React.FC<AlertProps> = ({ type, children }) => {
  const styles = {
    success: "text-green-700 bg-green-100 dark:bg-green-200 dark:text-green-800",
    error: "text-red-700 bg-red-100 dark:bg-red-200 dark:text-red-800",
  };

  return (
    <div className={`p-4 rounded-xl text-sm animate-fade-in ${styles[type]}`}>
      {children}
    </div>
  );
};
