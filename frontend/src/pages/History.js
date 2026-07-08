import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FiSearch, FiStar, FiTrash2, FiCopy, FiRefreshCw } from "react-icons/fi";
import DashboardLayout from "../components/DashboardLayout";
import { Card } from "../components/Button";
import { ConfirmDialog } from "../components/Modal";
import api from "../api/axios";

const typeFilters = [
  { value: "", label: "All" },
  { value: "generate", label: "Generated" },
  { value: "improve", label: "Improved" },
  { value: "tone", label: "Tone" },
  { value: "meeting", label: "Meeting" },
];

const History = () => {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [favoriteOnly, setFavoriteOnly] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/emails", {
        params: { search, type, favorite: favoriteOnly || undefined },
      });
      setEmails(data.emails);
    } catch {
      toast.error("Failed to load history");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, type, favoriteOnly]);

  const toggleFavorite = async (email) => {
    await api.put(`/emails/${email._id}/favorite`);
    load();
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/emails/${deleteTarget._id}`);
      toast.success("Email deleted");
      setDeleteTarget(null);
      load();
    } catch {
      toast.error("Failed to delete");
    }
  };

  const handleCopy = (email) => {
    navigator.clipboard.writeText(`Subject: ${email.subject}\n\n${email.body}`);
    toast.success("Copied to clipboard!");
  };

  return (
    <DashboardLayout title="History">
      <div className="flex flex-col sm:flex-row gap-4 justify-between mb-6">
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2 w-full sm:w-80">
          <FiSearch className="text-gray-400" size={16} />
          <input
            placeholder="Search history..."
            className="bg-transparent text-sm outline-none w-full placeholder:text-gray-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {typeFilters.map((f) => (
            <button
              key={f.value}
              onClick={() => setType(f.value)}
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                type === f.value ? "bg-primary text-white" : "bg-white border border-gray-200 text-gray-500 hover:bg-gray-50"
              }`}
            >
              {f.label}
            </button>
          ))}
          <button
            onClick={() => setFavoriteOnly((v) => !v)}
            className={`px-3 py-2 rounded-xl text-sm font-medium flex items-center gap-1 transition-colors ${
              favoriteOnly ? "bg-yellow-400 text-white" : "bg-white border border-gray-200 text-gray-500 hover:bg-gray-50"
            }`}
          >
            <FiStar size={14} /> Favorites
          </button>
        </div>
      </div>

      <Card className="overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead>
            <tr className="text-left text-gray-400 border-b border-gray-100">
              <th className="pb-3 font-medium">Subject</th>
              <th className="pb-3 font-medium">Type</th>
              <th className="pb-3 font-medium">Date</th>
              <th className="pb-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  <td colSpan={4} className="py-3">
                    <div className="h-6 bg-gray-100 rounded animate-pulse" />
                  </td>
                </tr>
              ))
            ) : emails.length ? (
              emails.map((email) => (
                <tr key={email._id} className="border-b border-gray-50 hover:bg-gray-50/60 transition-colors">
                  <td className="py-3 text-gray-700 max-w-[260px] truncate">{email.subject || "(no subject)"}</td>
                  <td className="py-3 capitalize text-gray-500">{email.type}</td>
                  <td className="py-3 text-gray-400">{new Date(email.createdAt).toLocaleDateString()}</td>
                  <td className="py-3">
                    <div className="flex items-center justify-end gap-3">
                      <button onClick={() => toggleFavorite(email)} className="text-gray-300 hover:text-yellow-400 transition-colors">
                        <FiStar size={16} fill={email.favorite ? "#FBBF24" : "none"} className={email.favorite ? "text-yellow-400" : ""} />
                      </button>
                      <button onClick={() => handleCopy(email)} className="text-gray-400 hover:text-primary transition-colors">
                        <FiCopy size={16} />
                      </button>
                      <button className="text-gray-400 hover:text-primary transition-colors" title="Regenerate (open in tool)">
                        <FiRefreshCw size={16} />
                      </button>
                      <button onClick={() => setDeleteTarget(email)} className="text-gray-400 hover:text-red-500 transition-colors">
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="py-8 text-center text-gray-400">
                  No emails found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Card>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete email?"
        message="This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </DashboardLayout>
  );
};

export default History;
