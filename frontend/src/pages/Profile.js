import React, { useState } from "react";
import { toast } from "react-toastify";
import { FiUser, FiMail, FiLock, FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import { Card, Button } from "../components/Button";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";

const Profile = () => {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || "");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { name };
      if (password) payload.password = password;
      const { data } = await api.put("/auth/profile", payload);
      updateUser(data.user);
      setPassword("");
      toast.success("Profile updated!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <DashboardLayout title="Profile">
      <div className="max-w-xl">
        <Card className="text-center mb-6">
          <div className="h-24 w-24 rounded-full bg-primary-50 text-primary flex items-center justify-center mx-auto text-3xl font-bold mb-4">
            {user?.name?.charAt(0)?.toUpperCase() || <FiUser />}
          </div>
          <h3 className="text-xl font-semibold text-gray-800">{user?.name}</h3>
          <p className="text-gray-500 flex items-center justify-center gap-2 mt-1">
            <FiMail size={14} /> {user?.email}
          </p>
        </Card>

        <Card>
          <h3 className="font-semibold text-gray-800 mb-5">Account Settings</h3>
          <form onSubmit={handleUpdate} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">Full Name</label>
              <div className="relative">
                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  className="input-field pl-10"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">Email</label>
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input className="input-field pl-10 bg-gray-50 text-gray-400" value={user?.email || ""} disabled />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">New Password</label>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="password"
                  className="input-field pl-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Leave blank to keep current password"
                />
              </div>
            </div>

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Saving..." : "Update Profile"}
            </Button>
          </form>
        </Card>

        <button
          onClick={handleLogout}
          className="mt-6 w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-red-500 font-medium hover:bg-red-50 transition-colors"
        >
          <FiLogOut /> Logout
        </button>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
