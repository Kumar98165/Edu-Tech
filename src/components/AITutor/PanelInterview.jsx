import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "../Auth/AuthProvider";

const PanelInterview = () => {
  const { user } = useAuth();
  const [stage, setStage] = useState("selection"); // selection, live, review
  const [selectedLanguage, setSelectedLanguage] = useState("english");
  const [selectedDifficulty, setSelectedDifficulty] = useState("medium");
  const [isInterviewActive, setIsInterviewActive] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [uploadedResume, setUploadedResume] = useState(null);
  const [currentInterviewer, setCurrentInterviewer] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [userResponse, setUserResponse] = useState("");
  const [conversation, setConversation] = useState([]);
  const [interviewTime, setInterviewTime] = useState(0);
  const [reportData, setReportData] = useState(null);
  const [isRecording, setIsRecording] = useState(false);

  const fileInputRef = useRef(null);
  const timerRef = useRef(null);
  const videoRef = useRef(null);

  // 3 AI Panel Members
  const panelMembers = [
    {
      id: 1,
      name: "Alex Johnson",
      role: "HR Manager",
      company: "Microsoft",
      experience: "12+ years",
      specialty: "Behavioral Questions",
      avatar: "👨‍💼",
      color: "blue",
      questions: [
        "Tell us about yourself",
        "Why should we hire you?",
        "Describe a challenging situation",
        "Where do you see yourself in 5 years?",
        "How do you handle stress?",
      ],
    },
    {
      id: 2,
      name: "Sarah Chen",
      role: "Tech Lead",
      company: "Google",
      experience: "8+ years",
      specialty: "Technical Skills",
      avatar: "👩‍💻",
      color: "purple",
      questions: [
        "Explain your technical background",
        "Describe a complex project",
        "How do you approach problem-solving?",
        "What technologies are you comfortable with?",
        "How do you stay updated?",
      ],
    },
    {
      id: 3,
      name: "Rajesh Sharma",
      role: "Department Head",
      company: "Public Service Commission",
      experience: "15+ years",
      specialty: "Government & Management",
      avatar: "👨‍🏫",
      color: "green",
      questions: [
        "Why government service?",
        "How do you handle public grievances?",
        "Describe your leadership style",
        "How do you implement policies?",
        "What is your management approach?",
      ],
    },
  ];

  // Languages
  const languages = [
    { id: "english", name: "English", flag: "🇬🇧", code: "en" },
    { id: "nepali", name: "नेपाली", flag: "🇳🇵", code: "ne" },
    { id: "hindi", name: "हिंदी", flag: "🇮🇳", code: "hi" },
  ];

  // Difficulty Levels
  const difficultyLevels = [
    {
      id: "easy",
      name: "Easy",
      description: "Basic questions, friendly panel",
      duration: 15,
      questionsPerPanel: 2,
      color: "green",
    },
    {
      id: "medium",
      name: "Medium",
      description: "Standard interview format",
      duration: 25,
      questionsPerPanel: 3,
      color: "yellow",
    },
    {
      id: "hard",
      name: "Hard",
      description: "Challenging scenario-based",
      duration: 40,
      questionsPerPanel: 4,
      color: "red",
    },
  ];

  // Handle Login
  const handleLogin = (e) => {
    e.preventDefault();
    // Demo login - In real app, connect to backend
    if (
      loginData.email === "demo@example.com" &&
      loginData.password === "demo123"
    ) {
      alert("Login successful! You can now access panel interview.");
      setShowLoginModal(false);
    } else {
      alert("Use demo@example.com / demo123 for demo access");
    }
  };

  // Handle Resume Upload
  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      setUploadedResume({
        name: file.name,
        size: (file.size / 1024).toFixed(2) + " KB",
        uploadedAt: new Date().toLocaleTimeString(),
      });
    } else {
      alert("Please upload a PDF file only");
    }
  };

  // Start Panel Interview
  const startPanelInterview = () => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    if (!uploadedResume) {
      const confirm = window.confirm(
        "Continue without resume? We recommend uploading for personalized questions."
      );
      if (!confirm) return;
    }

    setStage("live");
    setIsInterviewActive(true);
    setInterviewTime(0);
    setIsRecording(true);

    // Start timer
    timerRef.current = setInterval(() => {
      setInterviewTime((prev) => prev + 1);
    }, 1000);

    // Start with first panel member's question
    const firstQuestion = panelMembers[0].questions[0];
    setCurrentQuestion(firstQuestion);
    setConversation([
      {
        type: "panel",
        speaker: panelMembers[0].name,
        role: panelMembers[0].role,
        message: firstQuestion,
        time: "00:00",
      },
    ]);
  };

  // Submit Response
  const submitResponse = () => {
    if (!userResponse.trim()) {
      alert("Please enter your response");
      return;
    }

    // Add user response
    const newConversation = [
      ...conversation,
      {
        type: "candidate",
        speaker: "You",
        role: "Candidate",
        message: userResponse,
        time: formatTime(interviewTime),
      },
    ];
    setConversation(newConversation);
    setUserResponse("");

    // Determine next question
    const difficulty = difficultyLevels.find(
      (d) => d.id === selectedDifficulty
    );
    const questionsPerPanel = difficulty.questionsPerPanel;
    const currentPanelMember = panelMembers[currentInterviewer];

    // Check if current panel member has more questions
    const askedQuestions = newConversation.filter(
      (c) => c.type === "panel" && c.speaker === currentPanelMember.name
    ).length;

    if (askedQuestions < questionsPerPanel) {
      // Same panel member asks next question
      setTimeout(() => {
        const nextQuestion = currentPanelMember.questions[askedQuestions];
        setCurrentQuestion(nextQuestion);
        setConversation((prev) => [
          ...prev,
          {
            type: "panel",
            speaker: currentPanelMember.name,
            role: currentPanelMember.role,
            message: nextQuestion,
            time: formatTime(interviewTime + 1),
          },
        ]);
      }, 1000);
    } else {
      // Move to next panel member
      if (currentInterviewer < panelMembers.length - 1) {
        setCurrentInterviewer((prev) => prev + 1);
        setTimeout(() => {
          const nextPanel = panelMembers[currentInterviewer + 1];
          const nextQuestion = nextPanel.questions[0];
          setCurrentQuestion(nextQuestion);
          setConversation((prev) => [
            ...prev,
            {
              type: "panel",
              speaker: nextPanel.name,
              role: nextPanel.role,
              message: nextQuestion,
              time: formatTime(interviewTime + 1),
            },
          ]);
        }, 1500);
      } else {
        // Interview completed
        endInterview();
      }
    }
  };

  // Format time
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  // End Interview
  const endInterview = () => {
    clearInterval(timerRef.current);
    setIsInterviewActive(false);
    setIsRecording(false);
    setStage("review");
    generateReport();
  };

  // Generate Report
  const generateReport = () => {
    const report = {
      panelMembers: panelMembers.map((p) => ({ name: p.name, role: p.role })),
      language: languages.find((l) => l.id === selectedLanguage)?.name,
      difficulty: difficultyLevels.find((d) => d.id === selectedDifficulty)
        ?.name,
      duration: formatTime(interviewTime),
      date: new Date().toLocaleDateString(),
      conversation: conversation,
      scores: {
        communication: Math.floor(Math.random() * 20) + 80,
        technical: Math.floor(Math.random() * 20) + 75,
        confidence: Math.floor(Math.random() * 20) + 85,
        overall: Math.floor(Math.random() * 30) + 70,
      },
      feedback: {
        strengths: [
          "Good communication skills",
          "Clear thought process",
          "Professional demeanor",
          "Good technical knowledge",
        ],
        improvements: [
          "Could provide more specific examples",
          "Work on time management",
          "Improve technical depth",
          "More confidence needed",
        ],
      },
      recommendations: [
        "Practice more mock interviews",
        "Work on STAR method for answers",
        "Improve technical vocabulary",
        "Join public speaking groups",
      ],
    };
    setReportData(report);
  };

  // Download Report
  const downloadReport = () => {
    const element = document.createElement("a");
    const reportContent = `
      PANEL INTERVIEW REPORT
      ======================
      
      Interview Date: ${reportData.date}
      Duration: ${reportData.duration}
      Language: ${reportData.language}
      Difficulty: ${reportData.difficulty}
      
      PANEL MEMBERS:
      ${reportData.panelMembers
        .map((p) => `• ${p.name} (${p.role})`)
        .join("\n")}
      
      SCORES:
      Communication: ${reportData.scores.communication}/100
      Technical: ${reportData.scores.technical}/100
      Confidence: ${reportData.scores.confidence}/100
      Overall: ${reportData.scores.overall}/100
      
      STRENGTHS:
      ${reportData.feedback.strengths.map((s) => `• ${s}`).join("\n")}
      
      AREAS FOR IMPROVEMENT:
      ${reportData.feedback.improvements.map((i) => `• ${i}`).join("\n")}
      
      RECOMMENDATIONS:
      ${reportData.recommendations.map((r) => `• ${r}`).join("\n")}
      
      INTERVIEW TRANSCRIPT:
      ${reportData.conversation
        .map((c) => `${c.time} ${c.speaker} (${c.role}): ${c.message}`)
        .join("\n\n")}
    `;

    const blob = new Blob([reportContent], { type: "text/plain" });
    element.href = URL.createObjectURL(blob);
    element.download = `Panel_Interview_Report_${Date.now()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Cleanup
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md">
            <div className="p-8">
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">👥</div>
                <h2 className="text-3xl font-bold">Panel Interview Access</h2>
                <p className="text-gray-600 mt-2">
                  Login required for panel interview
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={loginData.email}
                    onChange={(e) =>
                      setLoginData({ ...loginData, email: e.target.value })
                    }
                    className="w-full p-4 border-2 border-gray-300 rounded-xl"
                    placeholder="demo@example.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Password</label>
                  <input
                    type="password"
                    value={loginData.password}
                    onChange={(e) =>
                      setLoginData({ ...loginData, password: e.target.value })
                    }
                    className="w-full p-4 border-2 border-gray-300 rounded-xl"
                    placeholder="demo123"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-xl font-bold text-lg"
                >
                  🔑 Login for Panel Interview
                </button>

                <div className="text-center text-sm text-gray-600">
                  <p>Demo: email: demo@example.com | password: demo123</p>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-800 to-purple-800 text-white py-8">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            👥 AI Panel Interview
          </h1>
          <p className="text-xl opacity-90">
            Practice with 3 AI interviewers in a real panel format
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Selection Stage */}
        {stage === "selection" && (
          <div className="space-y-8">
            {/* Panel Introduction */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold mb-6">Meet Your Panel</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {panelMembers.map((member) => (
                  <div
                    key={member.id}
                    className={`border-2 border-${member.color}-200 rounded-2xl p-6`}
                  >
                    <div className="text-center">
                      <div
                        className={`text-5xl mb-4 bg-${member.color}-100 p-4 rounded-full inline-block`}
                      >
                        {member.avatar}
                      </div>
                      <h3 className="text-xl font-bold">{member.name}</h3>
                      <p className="text-gray-600">{member.role}</p>
                      <p className="text-sm text-gray-500 mt-2">
                        {member.company}
                      </p>
                      <div className="mt-4">
                        <span className="text-sm bg-gray-100 px-3 py-1 rounded-full">
                          {member.experience}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-3">
                        {member.specialty}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Language & Difficulty */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-2xl font-bold mb-6">🌐 Select Language</h3>
                <div className="grid grid-cols-3 gap-4">
                  {languages.map((lang) => (
                    <button
                      key={lang.id}
                      onClick={() => setSelectedLanguage(lang.id)}
                      className={`p-5 rounded-xl text-center ${
                        selectedLanguage === lang.id
                          ? "bg-blue-100 border-2 border-blue-500"
                          : "bg-gray-50"
                      }`}
                    >
                      <div className="text-3xl mb-2">{lang.flag}</div>
                      <div className="font-bold">{lang.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-2xl font-bold mb-6">
                  📊 Select Difficulty
                </h3>
                <div className="space-y-4">
                  {difficultyLevels.map((level) => (
                    <button
                      key={level.id}
                      onClick={() => setSelectedDifficulty(level.id)}
                      className={`w-full p-4 rounded-xl text-left ${
                        selectedDifficulty === level.id
                          ? `bg-${level.color}-100 border-2 border-${level.color}-500`
                          : "bg-gray-50"
                      }`}
                    >
                      <div className="flex justify-between">
                        <span className="font-bold">{level.name}</span>
                        <span>{level.duration} min</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        {level.description}
                      </p>
                      <p className="text-xs text-gray-500 mt-2">
                        {level.questionsPerPanel} questions per panel member
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Resume Upload */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold mb-6">
                📄 Upload Your Resume (Recommended)
              </h3>
              <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleResumeUpload}
                  accept=".pdf"
                  className="hidden"
                />
                <div className="text-5xl mb-6">📄</div>
                <p className="text-gray-600 mb-6">
                  Upload PDF for personalized questions
                </p>
                <button
                  onClick={() => fileInputRef.current.click()}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold"
                >
                  Choose PDF File
                </button>

                {uploadedResume && (
                  <div className="mt-6 p-4 bg-green-50 rounded-xl">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">✅</span>
                        <div>
                          <div className="font-bold">Resume Uploaded</div>
                          <div className="text-sm text-gray-600">
                            {uploadedResume.name}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => setUploadedResume(null)}
                        className="text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Start Button */}
            <div className="text-center">
              <button
                onClick={startPanelInterview}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-12 py-4 rounded-2xl text-2xl font-bold hover:from-blue-700 hover:to-purple-700"
              >
                🎬 Start Panel Interview
              </button>
              <p className="text-gray-600 mt-4">
                You'll be interviewed by all 3 panel members sequentially
              </p>
            </div>
          </div>
        )}

        {/* Live Interview Stage */}
        {stage === "live" && (
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Interview Header */}
            <div className="bg-gradient-to-r from-blue-700 to-purple-700 text-white p-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Live Panel Interview</h2>
                  <p className="opacity-90">
                    {formatTime(interviewTime)} •{" "}
                    {panelMembers[currentInterviewer].name} is asking
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <span>RECORDING</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
              {/* Main Interview Area */}
              <div className="lg:col-span-2">
                {/* Panel View */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-4">👥 Current Panel</h3>
                  <div className="grid grid-cols-3 gap-4">
                    {panelMembers.map((member, index) => (
                      <div
                        key={member.id}
                        className={`p-4 rounded-xl text-center ${
                          index === currentInterviewer
                            ? `bg-${member.color}-100 border-2 border-${member.color}-500`
                            : "bg-gray-100"
                        }`}
                      >
                        <div className="text-3xl mb-2">{member.avatar}</div>
                        <div className="font-bold">{member.name}</div>
                        <div className="text-sm text-gray-600">
                          {member.role}
                        </div>
                        {index === currentInterviewer && (
                          <div className="mt-2 text-sm text-green-600">
                            ✓ Asking now
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Current Question */}
                <div className="bg-blue-50 rounded-2xl p-6 mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`text-3xl p-3 rounded-full bg-${panelMembers[currentInterviewer].color}-100`}
                    >
                      {panelMembers[currentInterviewer].avatar}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">
                        {panelMembers[currentInterviewer].name}
                      </h3>
                      <p className="text-gray-600">
                        {panelMembers[currentInterviewer].role}
                      </p>
                    </div>
                  </div>
                  <div className="text-lg bg-white p-5 rounded-xl shadow">
                    {currentQuestion}
                  </div>
                </div>

                {/* Response Area */}
                <div className="bg-white rounded-2xl p-6 border-2 border-gray-200">
                  <label className="block text-gray-700 mb-4 font-bold text-lg">
                    ✍️ Your Response:
                  </label>
                  <textarea
                    value={userResponse}
                    onChange={(e) => setUserResponse(e.target.value)}
                    placeholder="Type your answer here..."
                    className="w-full h-40 p-4 border-2 border-gray-300 rounded-xl text-lg"
                  />
                  <div className="flex gap-4 mt-6">
                    <button
                      onClick={submitResponse}
                      className="flex-1 bg-green-600 text-white py-4 rounded-xl font-bold text-lg"
                    >
                      📤 Submit Answer
                    </button>
                    <button
                      onClick={endInterview}
                      className="px-6 bg-red-600 text-white py-4 rounded-xl font-bold"
                    >
                      ⏹️ End Interview
                    </button>
                  </div>
                </div>
              </div>

              {/* Side Panel */}
              <div className="space-y-6">
                {/* Progress */}
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h3 className="font-bold text-lg mb-4">
                    📊 Interview Progress
                  </h3>
                  <div className="space-y-4">
                    {panelMembers.map((member, index) => (
                      <div key={member.id} className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            index < currentInterviewer
                              ? "bg-green-100 text-green-600"
                              : index === currentInterviewer
                              ? "bg-blue-100 text-blue-600"
                              : "bg-gray-100 text-gray-400"
                          }`}
                        >
                          {index < currentInterviewer ? "✓" : index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">{member.name}</div>
                          <div className="text-sm text-gray-500">
                            {member.role}
                          </div>
                        </div>
                        <div className="text-sm">
                          {index < currentInterviewer
                            ? "Completed"
                            : index === currentInterviewer
                            ? "In Progress"
                            : "Upcoming"}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Conversation Log */}
                <div className="bg-white rounded-2xl p-6 border-2 border-gray-200 h-64 overflow-y-auto">
                  <h3 className="font-bold text-lg mb-4">💬 Conversation</h3>
                  <div className="space-y-3">
                    {conversation.map((msg, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-lg ${
                          msg.type === "panel" ? "bg-blue-50" : "bg-green-50"
                        }`}
                      >
                        <div className="flex justify-between mb-1">
                          <span className="font-bold">{msg.speaker}</span>
                          <span className="text-sm text-gray-600">
                            {msg.time}
                          </span>
                        </div>
                        <p className="text-sm">{msg.message}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tips */}
                <div className="bg-yellow-50 rounded-2xl p-6">
                  <h3 className="font-bold text-lg mb-3">💡 Panel Tips</h3>
                  <ul className="space-y-2 text-sm">
                    <li>• Maintain eye contact with all panel members</li>
                    <li>• Address your answer to the entire panel</li>
                    <li>• Keep answers concise and structured</li>
                    <li>• Show confidence through body language</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Review Stage */}
        {stage === "review" && reportData && (
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-green-700 to-teal-700 text-white p-8">
              <div className="text-center">
                <h2 className="text-4xl font-bold mb-4">
                  🎉 Panel Interview Completed!
                </h2>
                <p className="text-xl">
                  Overall Score:{" "}
                  <span className="text-3xl font-bold">
                    {reportData.scores.overall}/100
                  </span>
                </p>
              </div>
            </div>

            <div className="p-8">
              {/* Scores */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-blue-50 p-6 rounded-xl text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {reportData.scores.communication}
                  </div>
                  <div className="text-gray-600">Communication</div>
                </div>
                <div className="bg-purple-50 p-6 rounded-xl text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {reportData.scores.technical}
                  </div>
                  <div className="text-gray-600">Technical</div>
                </div>
                <div className="bg-green-50 p-6 rounded-xl text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {reportData.scores.confidence}
                  </div>
                  <div className="text-gray-600">Confidence</div>
                </div>
                <div className="bg-yellow-50 p-6 rounded-xl text-center">
                  <div className="text-2xl font-bold text-yellow-600">
                    {reportData.scores.overall}
                  </div>
                  <div className="text-gray-600">Overall</div>
                </div>
              </div>

              {/* Feedback */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="bg-green-50 p-6 rounded-xl">
                  <h3 className="text-xl font-bold mb-4 text-green-800">
                    ✅ Strengths
                  </h3>
                  <ul className="space-y-2">
                    {reportData.feedback.strengths.map((item, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <span className="text-green-600">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl">
                  <h3 className="text-xl font-bold mb-4 text-red-800">
                    📈 Improvements
                  </h3>
                  <ul className="space-y-2">
                    {reportData.feedback.improvements.map((item, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <span className="text-red-600">⚠️</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-6">
                <button
                  onClick={downloadReport}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg"
                >
                  📄 Download Full Report
                </button>
                <button
                  onClick={() => setStage("selection")}
                  className="flex-1 bg-green-600 text-white py-4 rounded-xl font-bold text-lg"
                >
                  🔄 Practice Again
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PanelInterview;
