import React, { useState } from "react";
import { toast } from "react-toastify";
import DashboardLayout from "../components/DashboardLayout";
import { Card, Button } from "../components/Button";
import EmailResultCard from "../components/EmailResultCard";
import api from "../api/axios";

const tones = ["Professional", "Formal", "Friendly", "Confident", "Persuasive", "Polite"];

const ToneConverter = () => {
  const [sourceEmail, setSourceEmail] = useState("");
  const [tone, setTone] = useState("Professional");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const convert = async () => {
    if (!sourceEmail.trim()) {
      toast.error("Paste the original email first");
      return;
    }
    setLoading(true);
    setSaved(false);
    try {
      const { data } = await api.post("/emails/tone", { sourceEmail, tone });
      setResult(data.email);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to convert tone");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="Tone Converter">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold text-gray-800 mb-5">Original Email</h3>
          <textarea
            className="input-field min-h-[240px] mb-4"
            placeholder="Paste your original email..."
            value={sourceEmail}
            onChange={(e) => setSourceEmail(e.target.value)}
          />

          <label className="text-sm font-medium text-gray-600 mb-1 block">Target Tone</label>
          <select className="input-field mb-5" value={tone} onChange={(e) => setTone(e.target.value)}>
            {tones.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>

          <Button onClick={convert} disabled={loading} className="w-full">
            {loading ? "Converting..." : "Convert Tone"}
          </Button>
        </Card>

        <EmailResultCard
          subject={result?.subject}
          body={result?.body}
          loading={loading}
          onRegenerate={convert}
          onSave={() => {
            setSaved(true);
            toast.success("Saved to history!");
          }}
          saved={saved}
          emptyLabel="Your converted email will appear here."
        />
      </div>
    </DashboardLayout>
  );
};

export default ToneConverter;
