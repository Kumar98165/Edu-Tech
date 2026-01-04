import React from "react";

const ReportModal = ({ open, onClose, report }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-lg w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold">Session Report</h3>
          <button onClick={onClose} className="text-gray-500">
            ✕
          </button>
        </div>
        <div className="text-sm text-gray-700">
          {report ? (
            <pre className="whitespace-pre-wrap">
              {JSON.stringify(report, null, 2)}
            </pre>
          ) : (
            <p>No report available.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReportModal;
