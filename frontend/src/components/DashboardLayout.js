import React from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const DashboardLayout = ({ title, children }) => {
  return (
    <div className="flex min-h-screen bg-[#F8F7FD]">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <Navbar title={title} />
        <main className="p-6 animate-fadeIn">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
