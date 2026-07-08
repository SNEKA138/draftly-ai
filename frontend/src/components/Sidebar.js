import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FiGrid,
  FiEdit3,
  FiRefreshCw,
  FiRepeat,
  FiCalendar,
  FiLayers,
  FiClock,
  FiMessageCircle,
  FiUser,
  FiLogOut,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: FiGrid },
  { to: "/generate-email", label: "Generate Email", icon: FiEdit3 },
  { to: "/improve-email", label: "Improve Email", icon: FiRefreshCw },
  { to: "/tone-converter", label: "Tone Converter", icon: FiRepeat },
  { to: "/meeting-notes", label: "Meeting Notes", icon: FiCalendar },
  { to: "/templates", label: "Templates", icon: FiLayers },
  { to: "/history", label: "History", icon: FiClock },
  { to: "/ai-assistant", label: "AI Assistant", icon: FiMessageCircle },
];

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen sticky top-0 bg-white border-r border-gray-100 px-4 py-6">
      <div className="flex items-center gap-2 px-2 mb-8">
        <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center text-white text-lg">
          🤖
        </div>
        <span className="font-bold text-lg text-gray-800">Draftly AI</span>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 ${
                isActive
                  ? "bg-primary-50 text-primary"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-1 pt-4 border-t border-gray-100">
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 ${
              isActive ? "bg-primary-50 text-primary" : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
            }`
          }
        >
          <FiUser size={18} />
          Profile
        </NavLink>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-all duration-150"
        >
          <FiLogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
