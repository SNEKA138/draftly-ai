import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FiSearch, FiStar, FiEdit2, FiTrash2, FiPlus, FiCopy } from "react-icons/fi";
import DashboardLayout from "../components/DashboardLayout";
import { Card, Button } from "../components/Button";
import { Modal, ConfirmDialog } from "../components/Modal";
import { SkeletonCard } from "../components/Skeleton";
import api from "../api/axios";

const seedTemplates = [
  { title: "Leave Request", category: "HR", subject: "Leave Request", body: "Dear [Manager],\n\nI would like to request leave from [start date] to [end date] due to [reason]. Please let me know if you need any further information.\n\nThank you,\n[Your Name]" },
  { title: "Internship Application", category: "Career", subject: "Application for Internship", body: "Dear Hiring Team,\n\nI am excited to apply for the internship position at [Company]. I believe my skills in [skills] make me a strong fit.\n\nBest regards,\n[Your Name]" },
  { title: "Job Application", category: "Career", subject: "Application for [Position]", body: "Dear Hiring Manager,\n\nI am writing to apply for the [Position] role at [Company]. Please find my resume attached.\n\nSincerely,\n[Your Name]" },
  { title: "Meeting Request", category: "Business", subject: "Request for a Meeting", body: "Hi [Name],\n\nCould we schedule a meeting to discuss [topic]? Please let me know a time that works for you.\n\nBest,\n[Your Name]" },
  { title: "Thank You", category: "General", subject: "Thank You", body: "Hi [Name],\n\nThank you so much for [reason]. I really appreciate it.\n\nWarm regards,\n[Your Name]" },
  { title: "Follow-up", category: "Business", subject: "Following Up", body: "Hi [Name],\n\nJust following up on my previous email regarding [topic]. Let me know your thoughts whenever you get a chance.\n\nBest,\n[Your Name]" },
];

const Templates = () => {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ title: "", category: "General", subject: "", body: "" });

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/templates", { params: { search } });
      setTemplates(data.templates);
    } catch (err) {
      toast.error("Failed to load templates");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const seedIfEmpty = async () => {
    if (templates.length > 0) return;
    try {
      await Promise.all(seedTemplates.map((t) => api.post("/templates", t)));
      load();
    } catch {
      // ignore seed failures silently
    }
  };

  useEffect(() => {
    if (!loading && templates.length === 0 && !search) seedIfEmpty();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading]);

  const openCreate = () => {
    setForm({ title: "", category: "General", subject: "", body: "" });
    setEditing(null);
    setShowCreate(true);
  };

  const openEdit = (tpl) => {
    setForm({ title: tpl.title, category: tpl.category, subject: tpl.subject, body: tpl.body });
    setEditing(tpl);
    setShowCreate(true);
  };

  const handleSubmit = async () => {
    if (!form.title.trim() || !form.body.trim()) {
      toast.error("Title and body are required");
      return;
    }
    try {
      if (editing) {
        await api.put(`/templates/${editing._id}`, form);
        toast.success("Template updated");
      } else {
        await api.post("/templates", form);
        toast.success("Template created");
      }
      setShowCreate(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save template");
    }
  };

  const toggleFavorite = async (tpl) => {
    await api.put(`/templates/${tpl._id}/favorite`);
    load();
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/templates/${deleteTarget._id}`);
      toast.success("Template deleted");
      setDeleteTarget(null);
      load();
    } catch {
      toast.error("Failed to delete template");
    }
  };

  const handleCopy = (tpl) => {
    navigator.clipboard.writeText(`Subject: ${tpl.subject}\n\n${tpl.body}`);
    toast.success("Copied to clipboard!");
  };

  return (
    <DashboardLayout title="Templates">
      <div className="flex flex-col sm:flex-row gap-4 justify-between mb-6">
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2 w-full sm:w-80">
          <FiSearch className="text-gray-400" size={16} />
          <input
            placeholder="Search templates..."
            className="bg-transparent text-sm outline-none w-full placeholder:text-gray-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button onClick={openCreate} className="flex items-center gap-2 whitespace-nowrap">
          <FiPlus size={16} /> New Template
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
        ) : templates.length ? (
          templates.map((tpl) => (
            <Card key={tpl._id} className="hover:shadow-soft transition-shadow duration-200 flex flex-col">
              <div className="flex items-start justify-between mb-2">
                <span className="text-xs font-medium text-primary bg-primary-50 px-2 py-1 rounded-lg">
                  {tpl.category}
                </span>
                <button onClick={() => toggleFavorite(tpl)} className="text-gray-300 hover:text-yellow-400">
                  <FiStar size={18} fill={tpl.favorite ? "#FBBF24" : "none"} className={tpl.favorite ? "text-yellow-400" : ""} />
                </button>
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">{tpl.title}</h3>
              <p className="text-sm text-gray-500 line-clamp-3 flex-1 mb-4">{tpl.body}</p>
              <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                <button onClick={() => handleCopy(tpl)} className="text-gray-400 hover:text-primary transition-colors" title="Copy">
                  <FiCopy size={16} />
                </button>
                <button onClick={() => openEdit(tpl)} className="text-gray-400 hover:text-primary transition-colors" title="Edit">
                  <FiEdit2 size={16} />
                </button>
                <button onClick={() => setDeleteTarget(tpl)} className="text-gray-400 hover:text-red-500 transition-colors ml-auto" title="Delete">
                  <FiTrash2 size={16} />
                </button>
              </div>
            </Card>
          ))
        ) : (
          <p className="text-gray-400 col-span-full text-center py-10">No templates found.</p>
        )}
      </div>

      <Modal open={showCreate} onClose={() => setShowCreate(false)} title={editing ? "Edit Template" : "New Template"}>
        <div className="space-y-3">
          <input
            className="input-field"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
          />
          <textarea
            className="input-field min-h-[140px]"
            placeholder="Body"
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
          />
          <Button onClick={handleSubmit} className="w-full">
            {editing ? "Save Changes" : "Create Template"}
          </Button>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete template?"
        message={`This will permanently delete "${deleteTarget?.title}".`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </DashboardLayout>
  );
};

export default Templates;
