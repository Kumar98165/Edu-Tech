import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthProvider";

const AccessControl = ({ children }) => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [adminCredentials, setAdminCredentials] = useState({
    username: "",
    password: "",
  });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleAdminLogin = (e) => {
    e.preventDefault();
    // Hardcoded demo credentials
    const validCredentials = {
      admin: { username: "admin", password: "admin123" },
      teacher: { username: "teacher", password: "teacher123" },
      student: { username: "student", password: "student123" },
    };

    const userType = Object.keys(validCredentials).find(
      (key) =>
        validCredentials[key].username === adminCredentials.username &&
        validCredentials[key].password === adminCredentials.password
    );

    if (userType) {
      login({
        id: Date.now().toString(),
        name: adminCredentials.username,
        role: userType,
      });
      setShowLoginModal(false);
      navigate(`/${userType}-dashboard`);
    } else {
      alert("Invalid credentials. Try admin/admin123 (demo)");
    }
  };

  return (
    <>
      {/* Access Button */}
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setShowLoginModal(true)}
          className="bg-blue-600 text-white px-5 py-3 rounded-full shadow-lg hover:bg-blue-700 flex items-center gap-2"
        >
          🔑 Admin Access
        </button>
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">🔐 Admin Access</h2>
                <button
                  onClick={() => setShowLoginModal(false)}
                  className="text-2xl hover:text-red-600"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAdminLogin}>
                <div className="mb-4">
                  <label className="block text-gray-700 mb-2">Username</label>
                  <input
                    type="text"
                    value={adminCredentials.username}
                    onChange={(e) =>
                      setAdminCredentials({ ...adminCredentials, username: e.target.value })
                    }
                    className="w-full p-3 border rounded-lg"
                    placeholder="Enter username"
                    required
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-gray-700 mb-2">Password</label>
                  <input
                    type="password"
                    value={adminCredentials.password}
                    onChange={(e) =>
                      setAdminCredentials({ ...adminCredentials, password: e.target.value })
                    }
                    className="w-full p-3 border rounded-lg"
                    placeholder="Enter password"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700"
                >
                  Login
                </button>
              </form>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-bold mb-2">Demo Credentials</h3>
                <div className="text-sm space-y-1">
                  <div>Admin: admin / admin123</div>
                  <div>Teacher: teacher / teacher123</div>
                  <div>Student: student / student123</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {children}
    </>
  );
};

export default AccessControl;
