import React, { useState } from "react";
import { toast } from "react-toastify";
import DashboardLayout from "../components/DashboardLayout";
import { Card, Button } from "../components/Button";
import EmailResultCard from "../components/EmailResultCard";
import api from "../api/axios";

const meetingTypes = ["General", "Client Call", "Internal Standup", "Sales Meeting", "Interview", "Project Sync"];

const MeetingNotes = () => {
  const [notes, setNotes] = useState("");
  const [meetingType, setMeetingType] = useState("General");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const generate = async () => {
    if (!notes.trim()) {
      toast.error("Paste your meeting notes first");
      return;
    }
    setLoading(true);
    setSaved(false);
    try {
      const { data } = await api.post("/emails/meeting-notes", { notes, meetingType });
      setResult(data.email);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to process meeting notes");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="Meeting Notes">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold text-gray-800 mb-5">Meeting Notes</h3>
          <textarea
            className="input-field min-h-[220px] mb-4"
            placeholder="Paste or type your raw meeting notes..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <label className="text-sm font-medium text-gray-600 mb-1 block">Meeting Type</label>
          <select className="input-field mb-5" value={meetingType} onChange={(e) => setMeetingType(e.target.value)}>
            {meetingTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>

          <Button onClick={generate} disabled={loading} className="w-full">
            {loading ? "Generating..." : "Generate Follow-up Email"}
          </Button>
        </Card>

        <div className="space-y-6">
          {result?.meta?.summary && (
            <Card>
              <h3 className="font-semibold text-gray-800 mb-2">Summary</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{result.meta.summary}</p>

              {result.meta.actionItems?.length > 0 && (
                <>
                  <h4 className="font-semibold text-gray-800 mt-4 mb-2 text-sm">Action Items</h4>
                  <ul className="space-y-2">
                    {result.meta.actionItems.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </Card>
          )}

          <EmailResultCard
            subject={result?.subject}
            body={result?.body}
            loading={loading}
            onRegenerate={generate}
            onSave={() => {
              setSaved(true);
              toast.success("Saved to history!");
            }}
            saved={saved}
            emptyLabel="Your follow-up email will appear here."
          />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MeetingNotes;
