import React, { useState } from "react";
import { toast } from "react-toastify";
import DashboardLayout from "../components/DashboardLayout";
import { Card, Button } from "../components/Button";
import EmailResultCard from "../components/EmailResultCard";
import api from "../api/axios";

const modes = ["Improve Grammar", "Professional", "Friendly", "Formal", "Shorter", "Longer"];

const ImproveEmail = () => {
  const [sourceEmail, setSourceEmail] = useState("");
  const [mode, setMode] = useState("Improve Grammar");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const improve = async () => {
    if (!sourceEmail.trim()) {
      toast.error("Paste an email to improve");
      return;
    }
    setLoading(true);
    setSaved(false);
    try {
      const { data } = await api.post("/emails/improve", { sourceEmail, mode });
      setResult(data.email);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to improve email");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="Improve Email">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold text-gray-800 mb-5">Paste Your Email</h3>
          <textarea
            className="input-field min-h-[240px] mb-4"
            placeholder="Paste the email you want to improve..."
            value={sourceEmail}
            onChange={(e) => setSourceEmail(e.target.value)}
          />

          <label className="text-sm font-medium text-gray-600 mb-1 block">Improvement Style</label>
          <select className="input-field mb-5" value={mode} onChange={(e) => setMode(e.target.value)}>
            {modes.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>

          <Button onClick={improve} disabled={loading} className="w-full">
            {loading ? "Improving..." : "Improve"}
          </Button>
        </Card>

        <EmailResultCard
          subject={result?.subject}
          body={result?.body}
          loading={loading}
          onRegenerate={improve}
          onSave={() => {
            setSaved(true);
            toast.success("Saved to history!");
          }}
          saved={saved}
          emptyLabel="Your improved email will appear here."
        />
      </div>
    </DashboardLayout>
  );
};

export default ImproveEmail;
