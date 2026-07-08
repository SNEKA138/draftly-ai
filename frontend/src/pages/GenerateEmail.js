import React, { useState } from "react";
import { toast } from "react-toastify";
import DashboardLayout from "../components/DashboardLayout";
import { Card, Button } from "../components/Button";
import EmailResultCard from "../components/EmailResultCard";
import api from "../api/axios";

const tones = ["Professional", "Friendly", "Formal", "Confident", "Persuasive", "Polite"];
const lengths = ["Short", "Medium", "Long"];

const GenerateEmail = () => {
  const [form, setForm] = useState({
    recipient: "",
    purpose: "",
    tone: "Professional",
    length: "Medium",
    instructions: "",
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const generate = async () => {
    if (!form.purpose.trim()) {
      toast.error("Please describe the purpose of the email");
      return;
    }
    setLoading(true);
    setSaved(false);
    try {
      const { data } = await api.post("/emails/generate", form);
      setResult(data.email);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to generate email");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = () => {
    // Email is already persisted on generation; this just confirms to the user.
    setSaved(true);
    toast.success("Email saved to history!");
  };

  return (
    <DashboardLayout title="Generate Email">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold text-gray-800 mb-5">Email Details</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">Recipient</label>
              <input
                className="input-field"
                placeholder="e.g. Hiring Manager, John from Sales"
                value={form.recipient}
                onChange={handleChange("recipient")}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">Purpose</label>
              <textarea
                className="input-field min-h-[100px]"
                placeholder="What is this email about?"
                value={form.purpose}
                onChange={handleChange("purpose")}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-600 mb-1 block">Tone</label>
                <select className="input-field" value={form.tone} onChange={handleChange("tone")}>
                  {tones.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600 mb-1 block">Length</label>
                <select className="input-field" value={form.length} onChange={handleChange("length")}>
                  {lengths.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">Additional Instructions</label>
              <textarea
                className="input-field min-h-[80px]"
                placeholder="Any specific points to include? (optional)"
                value={form.instructions}
                onChange={handleChange("instructions")}
              />
            </div>

            <Button onClick={generate} disabled={loading} className="w-full">
              {loading ? "Generating..." : "Generate Email"}
            </Button>
          </div>
        </Card>

        <EmailResultCard
          subject={result?.subject}
          body={result?.body}
          loading={loading}
          onRegenerate={generate}
          onSave={handleSave}
          saved={saved}
        />
      </div>
    </DashboardLayout>
  );
};

export default GenerateEmail;
