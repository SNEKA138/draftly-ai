import React from "react";
import { FiBell, FiSearch } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ title = "Dashboard" }) => {
  const { user } = useAuth();

  const initials = (user?.name || "U")
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 glass border-b border-gray-100 px-6 py-4 flex items-center justify-between">
      <h1 className="text-xl font-semibold text-gray-800">{title}</h1>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2 w-64">
          <FiSearch className="text-gray-400" size={16} />
          <input
            placeholder="Search..."
            className="bg-transparent text-sm outline-none w-full placeholder:text-gray-400"
          />
        </div>

        <button className="relative h-10 w-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
          <FiBell size={18} className="text-gray-500" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary" />
        </button>

        <div className="h-10 w-10 rounded-xl bg-primary text-white flex items-center justify-center font-semibold text-sm">
          {initials}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
