import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiMail, FiLayers, FiStar, FiZap, FiEdit3, FiRefreshCw, FiRepeat, FiCalendar } from "react-icons/fi";
import DashboardLayout from "../components/DashboardLayout";
import { StatCard, Card } from "../components/Button";
import { SkeletonCard } from "../components/Skeleton";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";

const quickActions = [
  { to: "/generate-email", label: "Generate Email", icon: FiEdit3 },
  { to: "/improve-email", label: "Improve Email", icon: FiRefreshCw },
  { to: "/tone-converter", label: "Tone Converter", icon: FiRepeat },
  { to: "/meeting-notes", label: "Meeting Notes", icon: FiCalendar },
];

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/dashboard")
      .then(({ data }) => setData(data))
      .finally(() => setLoading(false));
  }, []);

  const stats = data?.stats || user?.stats || {};

  return (
    <DashboardLayout title="Dashboard">
      <p className="text-gray-500 mb-6">
        Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""} 👋 Here's what's happening with your emails.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
        ) : (
          <>
            <StatCard icon={FiMail} label="Emails Generated" value={stats.emailsGenerated || 0} />
            <StatCard icon={FiLayers} label="Templates Saved" value={stats.templatesSaved || 0} />
            <StatCard icon={FiStar} label="Favorites" value={stats.favorites || 0} />
            <StatCard icon={FiZap} label="AI Requests" value={stats.aiRequests || 0} />
          </>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {quickActions.map(({ to, label, icon: Icon }) => (
          <button
            key={to}
            onClick={() => navigate(to)}
            className="card p-5 flex flex-col items-start gap-3 hover:shadow-soft hover:-translate-y-0.5 transition-all duration-200 text-left"
          >
            <div className="h-10 w-10 rounded-xl bg-primary-50 text-primary flex items-center justify-center">
              <Icon size={18} />
            </div>
            <span className="text-sm font-medium text-gray-700">{label}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <h3 className="font-semibold text-gray-800 mb-4">Recent Activity</h3>
          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-4 bg-gray-100 rounded animate-pulse" />
              ))}
            </div>
          ) : data?.recentActivity?.length ? (
            <ul className="space-y-4">
              {data.recentActivity.map((a) => (
                <li key={a.id} className="flex items-start gap-3">
                  <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                  <div>
                    <p className="text-sm text-gray-700 font-medium">{a.subject}</p>
                    <p className="text-xs text-gray-400 capitalize">
                      {a.type} · {new Date(a.createdAt).toLocaleString()}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-400">No activity yet. Generate your first email!</p>
          )}
        </Card>

        <Card className="lg:col-span-2 overflow-x-auto">
          <h3 className="font-semibold text-gray-800 mb-4">Recent Emails</h3>
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-8 bg-gray-100 rounded animate-pulse" />
              ))}
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-400 border-b border-gray-100">
                  <th className="pb-3 font-medium">Subject</th>
                  <th className="pb-3 font-medium">Type</th>
                  <th className="pb-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {data?.recentEmails?.length ? (
                  data.recentEmails.map((e) => (
                    <tr key={e._id} className="border-b border-gray-50 hover:bg-gray-50/60 transition-colors">
                      <td className="py-3 text-gray-700 max-w-[220px] truncate">{e.subject || "(no subject)"}</td>
                      <td className="py-3 capitalize text-gray-500">{e.type}</td>
                      <td className="py-3 text-gray-400">{new Date(e.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="py-6 text-center text-gray-400">
                      No emails yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
