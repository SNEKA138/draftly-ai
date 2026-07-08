import React from "react";
import { Link } from "react-router-dom";
import { FiAlertTriangle } from "react-icons/fi";

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F7FD] text-center px-6">
    <div className="h-20 w-20 rounded-3xl bg-primary-50 text-primary flex items-center justify-center mb-6">
      <FiAlertTriangle size={32} />
    </div>
    <h1 className="text-6xl font-bold text-gray-800 mb-2">404</h1>
    <p className="text-gray-500 mb-8">The page you're looking for doesn't exist or has moved.</p>
    <Link
      to="/dashboard"
      className="px-6 py-3 rounded-2xl bg-primary text-white font-medium hover:bg-primary-600 transition-colors"
    >
      Back to Dashboard
    </Link>
  </div>
);

export default NotFound;
