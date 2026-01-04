import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaFilePdf, FaDownload } from "react-icons/fa";
import { AiOutlineClose } from "react-icons/ai";
import { MdPayment } from "react-icons/md";  
import PaymentModal from "./PaymentModal";
import LoginModal from "./LoginModal";
import ReportModal from "./ReportModal";
import VideoCall from "./VideoCall";
import InterviewSetup from "./InterviewSetup";


const AIInterviewSystem = () => {
  const [selectedAI, setSelectedAI] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState("english");
  const [selectedLevel, setSelectedLevel] = useState("medium");
  const [interviewStage, setInterviewStage] = useState("setup"); // setup, live, review
  const [isVideoActive, setIsVideoActive] = useState(false);
  const [uploadedResume, setUploadedResume] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [userResponse, setUserResponse] = useState("");
  const [conversation, setConversation] = useState([]);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [interviewTime, setInterviewTime] = useState(0);
  const [reportData, setReportData] = useState(null);

  const videoRef = useRef(null);
  const fileInputRef = useRef(null);
  const timerRef = useRef(null);
  const navigate = useNavigate();

  // AI Interviewers with detailed profiles
  const aiInterviewers = [
    {
      id: "hr_ai",
      name: "Alex Johnson",
      role: "Senior HR Manager",
      experience: "12+ years",
      specialty: "Behavioral Interviews",
      avatar: "👨‍💼",
      color: "blue-600",
      company: "Microsoft",
      interviews: "5,000+",
      languages: ["English", "Nepali", "Hindi"],
      description:
        "Specializes in corporate culture and soft skills assessment",
    },
    {
      id: "tech_ai",
      name: "Sarah Chen",
      role: "Tech Lead & AI Expert",
      experience: "8+ years",
      specialty: "Technical Interviews",
      avatar: "👩‍💻",
      color: "purple-600",
      company: "Google",
      interviews: "3,200+",
      languages: ["English", "Hindi"],
      description: "Focuses on technical problem-solving and coding skills",
    },
    {
      id: "gov_ai",
      name: "Rajesh Sharma",
      role: "Lok Sewa Board Member",
      experience: "15+ years",
      specialty: "Government Exams",
      avatar: "👨‍🏫",
      color: "green-600",
      company: "Public Service Commission",
      interviews: "7,800+",
      languages: ["Nepali", "English", "Hindi"],
      description: "Expert in government job interviews and exam patterns",
    },
  ];

  // Languages with detailed info
  const languages = [
    {
      id: "english",
      name: "English",
      flag: "🇬🇧",
      level: "Professional",
      code: "en-US",
      description: "International Business English",
    },
    {
      id: "nepali",
      name: "Nepali",
      flag: "🇳🇵",
      level: "Native",
      code: "ne-NP",
      description: "राजकीय र निजी क्षेत्रका लागि",
    },
    {
      id: "hindi",
      name: "Hindi",
      flag: "🇮🇳",
      level: "Fluent",
      code: "hi-IN",
      description: "भारतीय बजार र कम्पनीहरूका लागि",
    },
  ];

  // Difficulty Levels
  const difficultyLevels = [
    {
      id: "easy",
      name: "Easy",
      description: "Basic questions, friendly tone",
      timeLimit: 30,
      questions: 5,
      color: "green",
    },
    {
      id: "medium",
      name: "Medium",
      description: "Standard interview questions",
      timeLimit: 45,
      questions: 8,
      color: "yellow",
    },
    {
      id: "hard",
      name: "Hard",
      description: "Challenging scenarios",
      timeLimit: 60,
      questions: 12,
      color: "red",
    },
  ];

  // Questions based on AI and difficulty
  const interviewQuestions = {
    hr_ai: {
      easy: [
        "Tell me about yourself",
        "What are your strengths?",
        "Why do you want this job?",
        "Where do you see yourself in 5 years?",
        "Why should we hire you?",
      ],
      medium: [
        "Describe a challenging situation at work and how you handled it",
        "How do you handle conflicts with coworkers?",
        "What is your greatest professional achievement?",
        "How do you handle stress and pressure?",
        "What are your salary expectations?",
      ],
      hard: [
        "Tell me about a time you failed and what you learned",
        "Describe a situation where you had to persuade someone",
        "How would you handle an underperforming team member?",
        "What would you do in your first 90 days here?",
        "Describe a complex problem you solved",
      ],
    },
    tech_ai: {
      easy: [
        "Explain your technical background",
        "What programming languages are you comfortable with?",
        "Describe your experience with databases",
        "What projects have you worked on?",
        "How do you stay updated with new technologies?",
      ],
      medium: [
        "Explain a complex technical concept to a non-technical person",
        "Describe your experience with cloud services",
        "How do you approach debugging?",
        "What is your experience with Agile methodology?",
        "How do you ensure code quality?",
      ],
      hard: [
        "Design a scalable system architecture",
        "Explain a technical challenge you overcame",
        "How would you optimize a slow database query?",
        "Describe your experience with microservices",
        "How do you handle technical debt?",
      ],
    },
    gov_ai: {
      easy: [
        "Why do you want to join government service?",
        "What do you know about our organization?",
        "What are your qualifications for this position?",
        "How do you handle public grievances?",
        "What is your understanding of public administration?",
      ],
      medium: [
        "How would you implement a new government policy?",
        "Describe your experience with budget management",
        "How do you ensure transparency in your work?",
        "What is your approach to teamwork in government?",
        "How do you handle ethical dilemmas?",
      ],
      hard: [
        "How would you reform a dysfunctional department?",
        "Describe a complex policy implementation",
        "How do you balance political and administrative roles?",
        "What is your strategy for digital transformation?",
        "How do you measure success in government projects?",
      ],
    },
  };

  // Handle File Upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      setUploadedResume({
        name: file.name,
        size: (file.size / 1024).toFixed(2) + " KB",
        uploadedAt: new Date().toLocaleTimeString(),
        file: file,
      });
    } else {
      alert("Please upload a PDF file only");
    }
  };

  // Start Video Call Simulation
  const startVideoCall = () => {
    if (!selectedAI) {
      alert("Please select an AI interviewer");
      return;
    }

    // Check authentication
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }

    // Check payment for medium/hard levels
    if (selectedLevel !== "easy") {
      setShowPaymentModal(true);
      return;
    }

    setIsVideoActive(true);
    setInterviewStage("live");
    setInterviewTime(0);

    // Start timer
    timerRef.current = setInterval(() => {
      setInterviewTime((prev) => prev + 1);
    }, 1000);

    // Start conversation with first question
    const questions = interviewQuestions[selectedAI.id][selectedLevel];
    const firstQuestion = questions[0];
    setCurrentQuestion(firstQuestion);
    setConversation([
      {
        type: "ai",
        speaker: selectedAI.name,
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

    // Add user response to conversation
    const newConversation = [
      ...conversation,
      {
        type: "user",
        speaker: "You",
        message: userResponse,
        time: formatTime(interviewTime),
      },
    ];
    setConversation(newConversation);
    setUserResponse("");

    // AI responds with next question
    const questions = interviewQuestions[selectedAI.id][selectedLevel];
    const currentIndex =
      newConversation.filter((c) => c.type === "ai").length - 1;

    if (currentIndex < questions.length - 1) {
      setTimeout(() => {
        const nextQuestion = questions[currentIndex + 1];
        setCurrentQuestion(nextQuestion);
        setConversation((prev) => [
          ...prev,
          {
            type: "ai",
            speaker: selectedAI.name,
            message: nextQuestion,
            time: formatTime(interviewTime + 1),
          },
        ]);
      }, 1000);
    } else {
      // End interview
      endInterview();
    }
  };

  // End Interview and Generate Report
  const endInterview = () => {
    clearInterval(timerRef.current);
    setIsVideoActive(false);
    setInterviewStage("review");
    generateReport();
  };

  // Format time
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  // Generate Report
  const generateReport = () => {
    const report = {
      interviewer: selectedAI.name,
      language: languages.find((l) => l.id === selectedLanguage)?.name,
      difficulty: difficultyLevels.find((l) => l.id === selectedLevel)?.name,
      duration: formatTime(interviewTime),
      date: new Date().toLocaleDateString(),
      conversation: conversation,
      strengths: [
        "Good communication skills",
        "Clear thought process",
        "Professional demeanor",
      ],
      improvements: [
        "Need more specific examples",
        "Could elaborate more on technical aspects",
        "Work on time management",
      ],
      score: Math.floor(Math.random() * 30) + 70,
      recommendations: [
        "Practice more behavioral questions",
        "Improve technical vocabulary",
        "Work on confidence",
      ],
    };
    setReportData(report);
  };

  // Download Report as PDF
  const downloadReport = () => {
    const element = document.createElement("a");
    const reportContent = `
      AI INTERVIEW REPORT
      ===================
      
      Interviewer: ${reportData.interviewer}
      Language: ${reportData.language}
      Difficulty: ${reportData.difficulty}
      Duration: ${reportData.duration}
      Date: ${reportData.date}
      Score: ${reportData.score}/100
      
      STRENGTHS:
      ${reportData.strengths.map((s) => `• ${s}`).join("\n")}
      
      AREAS FOR IMPROVEMENT:
      ${reportData.improvements.map((i) => `• ${i}`).join("\n")}
      
      RECOMMENDATIONS:
      ${reportData.recommendations.map((r) => `• ${r}`).join("\n")}
      
      CONVERSATION LOG:
      ${reportData.conversation
        .map((c) => `${c.time} ${c.speaker}: ${c.message}`)
        .join("\n\n")}
    `;

    const blob = new Blob([reportContent], { type: "text/plain" });
    element.href = URL.createObjectURL(blob);
    element.download = `AI_Interview_Report_${Date.now()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Handle Login
  const handleLogin = (e) => {
    e.preventDefault();
    setIsAuthenticated(true);
    setShowLoginModal(false);
    alert("Login successful! You can now start the interview.");
  };

  // Handle Payment
  const handlePayment = (plan) => {
    setShowPaymentModal(false);
    alert(`Payment successful for ${plan} plan! Starting interview...`);
    setTimeout(() => {
      startVideoCall();
    }, 1000);
  };

  // Cleanup timer
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-800 to-purple-800 text-white py-8 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                🤖 AI Interview Master
              </h1>
              <p className="opacity-90">
                Practice with 3 AI experts • Real-time feedback • Detailed
                reports
              </p>
            </div>
            <div className="hidden md:block">
              {!isAuthenticated ? (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="bg-white text-blue-700 px-6 py-3 rounded-full font-bold hover:bg-gray-100"
                >
                  🔑 Login to Access
                </button>
              ) : (
                <button className="bg-green-600 text-white px-6 py-3 rounded-full font-bold">
                  ✅ Logged In
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Setup Phase */}
        {interviewStage === "setup" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* AI Interviewers */}
            <div className="space-y-8">
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
                  👥 Choose Your AI Interviewer
                  <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                    3 Experts Available
                  </span>
                </h2>
                <div className="space-y-4">
                  {aiInterviewers.map((ai) => (
                    <button
                      key={ai.id}
                      onClick={() => setSelectedAI(ai)}
                      className={`w-full p-5 rounded-xl text-left transition-all duration-300 border-2 ${
                        selectedAI?.id === ai.id
                          ? `border-${ai.color} bg-${ai.color.replace(
                              "600",
                              "50"
                            )}`
                          : "border-gray-200 hover:border-blue-300"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`text-4xl p-4 rounded-full bg-${ai.color.replace(
                            "600",
                            "100"
                          )}`}
                        >
                          {ai.avatar}
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-bold text-lg">{ai.name}</h3>
                              <p className="text-gray-600">{ai.role}</p>
                              <p className="text-sm text-gray-500 mt-1">
                                {ai.company} • {ai.interviews} interviews
                              </p>
                            </div>
                            {selectedAI?.id === ai.id && (
                              <span className="text-2xl text-green-500">✓</span>
                            )}
                          </div>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {ai.languages.map((lang) => (
                              <span
                                key={lang}
                                className="text-xs bg-gray-100 px-2 py-1 rounded"
                              >
                                {lang}
                              </span>
                            ))}
                          </div>
                          <p className="text-sm text-gray-600 mt-3">
                            {ai.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Language Selection */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">
                  🌐 Select Interview Language
                </h2>
                <div className="grid grid-cols-3 gap-4">
                  {languages.map((lang) => (
                    <button
                      key={lang.id}
                      onClick={() => setSelectedLanguage(lang.id)}
                      className={`p-5 rounded-xl text-center transition-all ${
                        selectedLanguage === lang.id
                          ? "bg-blue-50 border-2 border-blue-500 transform scale-105"
                          : "bg-gray-50 hover:bg-gray-100 border-2 border-transparent"
                      }`}
                    >
                      <div className="text-3xl mb-3">{lang.flag}</div>
                      <div className="font-bold text-lg">{lang.name}</div>
                      <div className="text-sm text-gray-600 mt-2">
                        {lang.level}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {lang.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Middle Column */}
            <div className="lg:col-span-2">
              {/* Upload Resume */}
              <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
                <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
                  📄 Upload Your Resume (Optional)
                  <span className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full">
                    PDF Only
                  </span>
                </h2>
                <div className="border-3 border-dashed border-gray-300 rounded-2xl p-10 text-center hover:border-blue-400 transition">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    accept=".pdf"
                    className="hidden"
                  />
                  <div className="text-6xl mb-6">📄</div>
                  <p className="text-gray-600 mb-6 text-lg">
                    Upload your resume for personalized questions (Max 5MB)
                  </p>
                  <button
                    onClick={() => fileInputRef.current.click()}
                    className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 text-lg"
                  >
                    📎 Choose PDF File
                  </button>

                  {uploadedResume && (
                    <div className="mt-8 p-5 bg-green-50 rounded-xl border border-green-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="text-3xl">✅</div>
                          <div>
                            <div className="font-bold text-lg">
                              Resume Uploaded
                            </div>
                            <div className="text-gray-600">
                              {uploadedResume.name} • {uploadedResume.size}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => setUploadedResume(null)}
                          className="text-red-600 hover:text-red-800"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Difficulty Level */}
              <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">
                  📊 Select Difficulty Level
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {difficultyLevels.map((level) => (
                    <button
                      key={level.id}
                      onClick={() => setSelectedLevel(level.id)}
                      className={`p-6 rounded-xl text-left transition-all ${
                        selectedLevel === level.id
                          ? `ring-4 ring-${level.color}-300 bg-${level.color}-50 transform scale-105`
                          : "bg-gray-50 hover:bg-gray-100"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`text-2xl font-bold text-${level.color}-600`}
                        >
                          {level.name.toUpperCase()}
                        </div>
                        {selectedLevel === level.id && (
                          <span className="text-2xl">🎯</span>
                        )}
                      </div>
                      <p className="text-gray-700 mb-4">{level.description}</p>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>⏱️ Time Limit:</span>
                          <span className="font-bold">
                            {level.timeLimit} min
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>❓ Questions:</span>
                          <span className="font-bold">{level.questions}</span>
                        </div>
                        {level.id !== "easy" && (
                          <div className="mt-3 pt-3 border-t border-gray-200">
                            <div className="text-amber-600 font-bold">
                              💰 Requires Payment
                            </div>
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💡</span>
                    <p className="text-gray-700">
                      <strong>Easy:</strong> Free trial •{" "}
                      <strong>Medium/Hard:</strong> Premium features with
                      detailed feedback
                    </p>
                  </div>
                </div>
              </div>

              {/* Start Interview Button */}
              <div className="text-center">
                <button
                  onClick={startVideoCall}
                  disabled={!selectedAI}
                  className={`px-12 py-6 rounded-2xl text-2xl font-bold transition-all ${
                    !selectedAI
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-xl hover:shadow-2xl transform hover:scale-105"
                  }`}
                >
                  🎬 START AI INTERVIEW
                </button>
                {!selectedAI && (
                  <p className="text-red-600 mt-4">
                    Please select an AI interviewer first
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Live Interview Phase */}
        {interviewStage === "live" && (
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Interview Header */}
            <div className="bg-gradient-to-r from-blue-700 to-purple-700 text-white p-6">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">{selectedAI?.avatar}</div>
                  <div>
                    <h2 className="text-2xl font-bold">
                      Live Interview in Progress
                    </h2>
                    <p className="opacity-90">
                      {selectedAI?.name} •{" "}
                      {languages.find((l) => l.id === selectedLanguage)?.name} •
                      {
                        difficultyLevels.find((l) => l.id === selectedLevel)
                          ?.name
                      }{" "}
                      Level
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-mono font-bold">
                    {formatTime(interviewTime)}
                  </div>
                  <div className="text-sm opacity-90">Interview Duration</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
              {/* Video Call Interface */}
              <div className="lg:col-span-2">
                <div className="bg-gray-900 rounded-2xl p-4 aspect-video mb-6">
                  {isVideoActive ? (
                    <div className="h-full flex flex-col items-center justify-center">
                      <div className="text-8xl mb-6">{selectedAI?.avatar}</div>
                      <div className="text-white text-2xl font-bold mb-2">
                        {selectedAI?.name} is speaking...
                      </div>
                      <div className="text-gray-400">
                        AI is analyzing your response
                      </div>
                      <div className="mt-6 flex gap-4">
                        <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
                        <div className="text-white">LIVE</div>
                      </div>
                    </div>
                  ) : (
                    <div className="h-full flex items-center justify-center text-white">
                      <div className="text-center">
                        <div className="text-6xl mb-4">🎥</div>
                        <p className="text-xl">Video Call Ready</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Current Question */}
                <div className="bg-blue-50 rounded-2xl p-6 mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-2xl">❓</div>
                    <h3 className="text-xl font-bold">Current Question</h3>
                  </div>
                  <div className="text-lg bg-white p-4 rounded-xl shadow">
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
                    placeholder="Type your answer here... Speak clearly and provide examples"
                    className="w-full h-48 p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                    disabled={!isVideoActive}
                  />
                  <div className="flex gap-4 mt-6">
                    <button
                      onClick={submitResponse}
                      className="flex-1 bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700"
                    >
                      📤 Submit Response
                    </button>
                    <button
                      onClick={() => {
                        // Skip question
                        submitResponse();
                      }}
                      className="px-6 bg-yellow-600 text-white py-4 rounded-xl font-bold hover:bg-yellow-700"
                    >
                      ⏭️ Skip
                    </button>
                  </div>
                </div>
              </div>

              {/* Conversation & Controls */}
              <div className="space-y-6">
                {/* Conversation Log */}
                <div className="bg-gray-50 rounded-2xl p-6 h-96 overflow-y-auto">
                  <h3 className="font-bold text-lg mb-4">
                    💬 Conversation Log
                  </h3>
                  <div className="space-y-4">
                    {conversation.map((msg, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-lg ${
                          msg.type === "ai"
                            ? "bg-blue-100 border-l-4 border-blue-500"
                            : "bg-green-100 border-l-4 border-green-500"
                        }`}
                      >
                        <div className="flex justify-between mb-1">
                          <span className="font-bold">{msg.speaker}</span>
                          <span className="text-sm text-gray-600">
                            {msg.time}
                          </span>
                        </div>
                        <p>{msg.message}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Controls */}
                <div className="bg-white rounded-2xl p-6 border-2 border-gray-200">
                  <h3 className="font-bold text-lg mb-4">🎮 Controls</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <button className="p-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
                      🎤 Speak
                    </button>
                    <button className="p-4 bg-gray-600 text-white rounded-xl hover:bg-gray-700">
                      🔊 Mute
                    </button>
                    <button className="p-4 bg-purple-600 text-white rounded-xl hover:bg-purple-700">
                      📷 Video
                    </button>
                    <button
                      className="p-4 bg-red-600 text-white rounded-xl hover:bg-red-700"
                      onClick={endInterview}
                    >
                      ⏹️ End
                    </button>
                  </div>
                </div>

                {/* Tips */}
                <div className="bg-yellow-50 rounded-2xl p-6 border border-yellow-200">
                  <h3 className="font-bold text-lg mb-3 text-yellow-800">
                    💡 Tips
                  </h3>
                  <ul className="space-y-2 text-yellow-700">
                    <li>• Speak clearly and confidently</li>
                    <li>• Use STAR method for examples</li>
                    <li>• Maintain eye contact (look at camera)</li>
                    <li>• Take 5 seconds to think</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Review Phase */}
        {interviewStage === "review" && reportData && (
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-green-700 to-teal-700 text-white p-8">
              <div className="text-center">
                <h2 className="text-4xl font-bold mb-4">
                  🎉 Interview Completed!
                </h2>
                <p className="text-xl opacity-90">
                  Your performance report is ready. Score:{" "}
                  <span className="text-3xl font-bold">
                    {reportData.score}/100
                  </span>
                </p>
              </div>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Report Summary */}
                <div className="lg:col-span-2">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-blue-50 p-6 rounded-xl text-center">
                      <div className="text-2xl mb-2">🤖</div>
                      <div className="font-bold">{reportData.interviewer}</div>
                      <div className="text-sm text-gray-600">Interviewer</div>
                    </div>
                    <div className="bg-green-50 p-6 rounded-xl text-center">
                      <div className="text-2xl mb-2">🌐</div>
                      <div className="font-bold">{reportData.language}</div>
                      <div className="text-sm text-gray-600">Language</div>
                    </div>
                    <div className="bg-purple-50 p-6 rounded-xl text-center">
                      <div className="text-2xl mb-2">⏱️</div>
                      <div className="font-bold">{reportData.duration}</div>
                      <div className="text-sm text-gray-600">Duration</div>
                    </div>
                    <div className="bg-yellow-50 p-6 rounded-xl text-center">
                      <div className="text-2xl mb-2">📊</div>
                      <div className="font-bold">{reportData.difficulty}</div>
                      <div className="text-sm text-gray-600">Level</div>
                    </div>
                  </div>

                  {/* Strengths & Improvements */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div className="bg-green-50 p-6 rounded-xl">
                      <h3 className="text-xl font-bold mb-4 text-green-800">
                        ✅ Strengths
                      </h3>
                      <ul className="space-y-3">
                        {reportData.strengths.map((strength, index) => (
                          <li key={index} className="flex items-center gap-3">
                            <span className="text-green-600">✓</span>
                            <span>{strength}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-red-50 p-6 rounded-xl">
                      <h3 className="text-xl font-bold mb-4 text-red-800">
                        📈 Areas for Improvement
                      </h3>
                      <ul className="space-y-3">
                        {reportData.improvements.map((improvement, index) => (
                          <li key={index} className="flex items-center gap-3">
                            <span className="text-red-600">⚠️</span>
                            <span>{improvement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div className="bg-blue-50 p-6 rounded-xl">
                    <h3 className="text-xl font-bold mb-4 text-blue-800">
                      🎯 Recommendations
                    </h3>
                    <ul className="space-y-3">
                      {reportData.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-center gap-3">
                          <span className="text-blue-600">🎯</span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-6">
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <h3 className="text-xl font-bold mb-6">
                      📥 Download Report
                    </h3>
                    <button
                      onClick={downloadReport}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 mb-4"
                    >
                      📄 Download PDF Report
                    </button>
                    <button className="w-full bg-gray-800 text-white py-4 rounded-xl font-bold hover:bg-gray-900">
                      📊 View Detailed Analytics
                    </button>
                  </div>

                  <div className="bg-white border-2 border-gray-200 p-6 rounded-xl">
                    <h3 className="text-xl font-bold mb-6">🔄 Next Steps</h3>
                    <div className="space-y-4">
                      <button className="w-full text-left p-4 bg-blue-50 rounded-lg hover:bg-blue-100">
                        <div className="font-bold">🔄 Practice Again</div>
                        <div className="text-sm text-gray-600">
                          Try with different settings
                        </div>
                      </button>
                      <button className="w-full text-left p-4 bg-green-50 rounded-lg hover:bg-green-100">
                        <div className="font-bold">🎓 Enroll in Course</div>
                        <div className="text-sm text-gray-600">
                          Improve your interview skills
                        </div>
                      </button>
                      <button
                        onClick={() => setInterviewStage("setup")}
                        className="w-full text-left p-4 bg-purple-50 rounded-lg hover:bg-purple-100"
                      >
                        <div className="font-bold">🏠 Back to Setup</div>
                        <div className="text-sm text-gray-600">
                          Start new interview
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Conversation History */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold mb-6">
                  💬 Full Conversation
                </h3>
                <div className="bg-gray-50 rounded-xl p-6 max-h-96 overflow-y-auto">
                  {reportData.conversation.map((msg, index) => (
                    <div key={index} className="mb-4">
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className={`font-bold ${
                            msg.type === "ai"
                              ? "text-blue-600"
                              : "text-green-600"
                          }`}
                        >
                          {msg.speaker}
                        </span>
                        <span className="text-sm text-gray-500">
                          {msg.time}
                        </span>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        {msg.message}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md">
            <div className="p-8">
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">🔐</div>
                <h2 className="text-3xl font-bold">Access Required</h2>
                <p className="text-gray-600 mt-2">
                  Login to start AI interview
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Password</label>
                  <input
                    type="password"
                    className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter password"
                    required
                  />
                </div>

                <div className="flex items-center">
                  <input type="checkbox" id="remember" className="mr-2" />
                  <label htmlFor="remember" className="text-gray-600">
                    Remember me
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700"
                >
                  🔑 Login to Start Interview
                </button>

                <div className="text-center">
                  <p className="text-gray-600">Don't have an account?</p>
                  <button
                    type="button"
                    className="text-blue-600 font-bold hover:text-blue-800"
                  >
                    Register Now
                  </button>
                </div>
              </form>

              <div className="mt-8 p-4 bg-gray-50 rounded-xl">
                <h3 className="font-bold mb-2">Demo Access:</h3>
                <p className="text-sm text-gray-600">
                  Email: demo@example.com | Password: demo123
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl">
            <div className="p-8">
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">💰</div>
                <h2 className="text-3xl font-bold">Upgrade Required</h2>
                <p className="text-gray-600 mt-2">
                  Medium & Hard levels require premium access
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="border-2 border-blue-200 rounded-xl p-6 hover:border-blue-500 transition">
                  <h3 className="text-xl font-bold mb-4 text-blue-700">
                    🎯 Medium Level
                  </h3>
                  <div className="text-3xl font-bold mb-2">$9.99</div>
                  <p className="text-gray-600 mb-4">One-time access</p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2">
                      <span className="text-green-600">✓</span>
                      <span>8 interview questions</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-600">✓</span>
                      <span>Detailed feedback</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-600">✓</span>
                      <span>PDF report</span>
                    </li>
                  </ul>
                  <button
                    onClick={() => handlePayment("Medium")}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700"
                  >
                    Select Medium
                  </button>
                </div>

                <div className="border-2 border-purple-200 rounded-xl p-6 hover:border-purple-500 transition">
                  <h3 className="text-xl font-bold mb-4 text-purple-700">
                    🔥 Hard Level
                  </h3>
                  <div className="text-3xl font-bold mb-2">$19.99</div>
                  <p className="text-gray-600 mb-4">One-time access</p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2">
                      <span className="text-green-600">✓</span>
                      <span>12 challenging questions</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-600">✓</span>
                      <span>Advanced analytics</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-600">✓</span>
                      <span>Expert review session</span>
                    </li>
                  </ul>
                  <button
                    onClick={() => handlePayment("Hard")}
                    className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700"
                  >
                    Select Hard
                  </button>
                </div>
              </div>

              <div className="text-center">
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="text-gray-600 hover:text-gray-800"
                >
                  ← Back to Easy (Free) Level
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIInterviewSystem;
