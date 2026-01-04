import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthProvider";

const AILogin = ({ onClose, redirectPath = "/ai-tutor" }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const { login, register } = useAuth();
  const navigate = useNavigate();

  // Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = login(email, password);

      if (result.success) {
        alert(`Welcome ${result.user.name}! You can now access AI Tutor.`);
        if (onClose) onClose();
        navigate(redirectPath);
      } else {
        setError(result.message || "Invalid credentials");
      }
    } catch (err) {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle Register
  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    // Validation
    if (registerData.password !== registerData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (registerData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const result = register({
        name: registerData.name,
        email: registerData.email,
        password: registerData.password,
      });

      if (result.success) {
        alert(`Registration successful! Welcome ${result.user.name}`);
        setShowRegister(false);
        if (onClose) onClose();
        navigate(redirectPath);
      }
    } catch (err) {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Demo Login
  const handleDemoLogin = (role) => {
    const demoCredentials = {
      student: { email: "student@example.com", password: "student123" },
      teacher: { email: "teacher@example.com", password: "teacher123" },
      admin: { email: "admin@example.com", password: "admin123" },
      demo: { email: "demo@example.com", password: "demo123" },
    };

    setEmail(demoCredentials[role].email);
    setPassword(demoCredentials[role].password);

    // Auto login after 500ms
    setTimeout(() => {
      const result = login(
        demoCredentials[role].email,
        demoCredentials[role].password
      );
      if (result.success) {
        alert(`Logged in as ${result.user.name} (${result.user.role})`);
        if (onClose) onClose();
        navigate(redirectPath);
      }
    }, 500);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md">
        <div className="p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">🤖</div>
            <h2 className="text-3xl font-bold">
              {showRegister ? "Create Account" : "AI Tutor Login"}
            </h2>
            <p className="text-gray-600 mt-2">
              {showRegister
                ? "Create an account to access AI Tutor"
                : "Login to practice with AI tutors"}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 text-red-700 p-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          {/* Login Form */}
          {!showRegister ? (
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter password"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 ${
                  loading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {loading ? "Logging in..." : "🔑 Login to AI Tutor"}
              </button>
            </form>
          ) : (
            /* Register Form */
            <form onSubmit={handleRegister} className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={registerData.name}
                  onChange={(e) =>
                    setRegisterData({ ...registerData, name: e.target.value })
                  }
                  className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={registerData.email}
                  onChange={(e) =>
                    setRegisterData({ ...registerData, email: e.target.value })
                  }
                  className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  value={registerData.password}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      password: e.target.value,
                    })
                  }
                  className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                  placeholder="At least 6 characters"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={registerData.confirmPassword}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                  placeholder="Re-enter password"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full bg-gradient-to-r from-green-600 to-teal-600 text-white p-4 rounded-xl font-bold text-lg hover:from-green-700 hover:to-teal-700 ${
                  loading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {loading ? "Creating account..." : "📝 Create Account"}
              </button>
            </form>
          )}

          {/* Demo Login Buttons */}
          <div className="mt-8">
            <p className="text-center text-gray-600 mb-4">Quick Demo Login:</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleDemoLogin("demo")}
                className="p-3 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200"
              >
                🤖 Demo User
              </button>
              <button
                onClick={() => handleDemoLogin("student")}
                className="p-3 bg-green-100 text-green-700 rounded-lg hover:bg-green-200"
              >
                👨‍🎓 Student
              </button>
              <button
                onClick={() => handleDemoLogin("teacher")}
                className="p-3 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200"
              >
                👨‍🏫 Teacher
              </button>
              <button
                onClick={() => handleDemoLogin("admin")}
                className="p-3 bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
              >
                👑 Admin
              </button>
            </div>
          </div>

          {/* Toggle Register/Login */}
          <div className="text-center mt-8">
            <button
              onClick={() => setShowRegister(!showRegister)}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              {showRegister
                ? "Already have an account? Login"
                : "Don't have an account? Register"}
            </button>
          </div>

          {/* Close Button */}
          {onClose && (
            <div className="text-center mt-6">
              <button
                onClick={onClose}
                className="text-gray-600 hover:text-gray-800"
              >
                ← Back to AI Tutor
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AILogin;
