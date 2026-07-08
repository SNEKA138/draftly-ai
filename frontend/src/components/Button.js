import React from "react";

export const Button = ({ children, variant = "primary", className = "", ...props }) => {
  const base = variant === "primary" ? "btn-primary" : "btn-secondary";
  return (
    <button className={`${base} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const Card = ({ children, className = "" }) => (
  <div className={`card p-6 ${className}`}>{children}</div>
);

export const StatCard = ({ icon: Icon, label, value }) => (
  <Card className="flex items-center gap-4 hover:shadow-soft transition-shadow duration-200">
    <div className="h-12 w-12 rounded-2xl bg-primary-50 text-primary flex items-center justify-center">
      <Icon size={22} />
    </div>
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  </Card>
);

export default Button;
