import React from "react";
import { FiCopy, FiSave, FiDownload, FiRefreshCw, FiStar } from "react-icons/fi";
import { toast } from "react-toastify";
import { Card } from "./Button";

const EmailResultCard = ({
  subject,
  body,
  loading,
  onRegenerate,
  onSave,
  saved,
  favorite,
  onToggleFavorite,
  emptyLabel = "Your generated email will appear here.",
}) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
    toast.success("Copied to clipboard!");
  };

  const handleDownload = () => {
    const blob = new Blob([`Subject: ${subject}\n\n${body}`], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(subject || "email").slice(0, 40)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <Card className="flex items-center justify-center min-h-[320px]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-full border-2 border-primary-200 border-t-primary animate-spin" />
          <p className="text-sm text-gray-500">Draftly AI is writing...</p>
        </div>
      </Card>
    );
  }

  if (!body) {
    return (
      <Card className="flex items-center justify-center min-h-[320px] text-center text-gray-400 text-sm">
        {emptyLabel}
      </Card>
    );
  }

  return (
    <Card className="min-h-[320px] flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400 mb-1">Subject</p>
          <h3 className="font-semibold text-gray-800">{subject || "(no subject)"}</h3>
        </div>
        {onToggleFavorite && (
          <button onClick={onToggleFavorite} className="text-gray-300 hover:text-yellow-400 transition-colors">
            <FiStar size={20} fill={favorite ? "#FBBF24" : "none"} className={favorite ? "text-yellow-400" : ""} />
          </button>
        )}
      </div>

      <div className="flex-1 whitespace-pre-wrap text-sm text-gray-700 leading-relaxed border-t border-gray-100 pt-4">
        {body}
      </div>

      <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-gray-100">
        <button onClick={handleCopy} className="btn-secondary flex items-center gap-2 !px-4 !py-2 text-sm">
          <FiCopy size={15} /> Copy
        </button>
        {onSave && (
          <button onClick={onSave} className="btn-secondary flex items-center gap-2 !px-4 !py-2 text-sm">
            <FiSave size={15} /> {saved ? "Saved" : "Save"}
          </button>
        )}
        <button onClick={handleDownload} className="btn-secondary flex items-center gap-2 !px-4 !py-2 text-sm">
          <FiDownload size={15} /> Download
        </button>
        {onRegenerate && (
          <button onClick={onRegenerate} className="btn-primary flex items-center gap-2 !px-4 !py-2 text-sm ml-auto">
            <FiRefreshCw size={15} /> Regenerate
          </button>
        )}
      </div>
    </Card>
  );
};

export default EmailResultCard;
