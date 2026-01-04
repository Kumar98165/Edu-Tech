// AITutor.jsx
import React, { useState } from "react";
import { useAuth } from "../../Auth/AuthProvider";
import AILogin from "../../Auth/AILogin";
import PanelInterview from "../../AITutor/PanelInterview"; // panel interview component

const AITutor = () => {
  const { user, logout } = useAuth();
  const [selectedMode, setSelectedMode] = useState("panel"); // panel, single
  const [showLoginModal, setShowLoginModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* User Info Bar */}
      <div className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">🤖 AI Language Tutor</h1>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{user.avatar || "👤"}</div>
                  <div>
                    <div className="font-bold">{user.name}</div>
                    <div className="text-sm text-gray-600 capitalize">
                      {user.role}
                    </div>
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-bold hover:from-blue-700 hover:to-purple-700"
                >
                  🔑 Login to Access AI Tutor
                </button>
                {showLoginModal && (
                  <AILogin onClose={() => setShowLoginModal(false)} />
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mode Selection */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-6">🤖 AI Interview Practice</h1>
          <p className="text-xl mb-8">Choose your interview mode</p>

          <div className="inline-flex bg-white/20 rounded-full p-1">
            <button
              onClick={() => setSelectedMode("panel")}
              className={`px-8 py-3 rounded-full font-bold ${
                selectedMode === "panel"
                  ? "bg-white text-blue-700"
                  : "text-white"
              }`}
            >
              👥 Panel Interview (3 AI)
            </button>
            <button
              onClick={() => setSelectedMode("single")}
              className={`px-8 py-3 rounded-full font-bold ${
                selectedMode === "single"
                  ? "bg-white text-blue-700"
                  : "text-white"
              }`}
            >
              👤 Single Interviewer
            </button>
          </div>
        </div>
      </div>

      {/* Show Selected Mode */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {selectedMode === "panel" ? (
          <PanelInterview />
        ) : (
          <div className="text-center py-12">
            <div className="text-5xl mb-6">👤</div>
            <h2 className="text-3xl font-bold mb-4">Single Interviewer Mode</h2>
            <p className="text-gray-600 mb-8">
              Coming soon! Currently showing Panel Interview mode.
            </p>
            <button
              onClick={() => setSelectedMode("panel")}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold"
            >
              Switch to Panel Interview
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AITutor;
