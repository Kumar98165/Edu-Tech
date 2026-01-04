import React from "react";

const ParentDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-4xl w-full p-8 bg-white rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-4">Parent Dashboard</h1>
        <p className="text-gray-600">Welcome to the parent dashboard — here you'll see child progress, upcoming classes, and reports.</p>
      </div>
    </div>
  );
};

export default ParentDashboard;