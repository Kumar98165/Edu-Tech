import React, { createContext, useContext, useState, useEffect } from "react";

// Create Auth Context
const AuthContext = createContext();

// Custom hook to use auth
export const useAuth = () => useContext(AuthContext);

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Demo users database (In real app, this would be from backend)
  const demoUsers = [
    {
      id: 1,
      email: "student@example.com",
      password: "student123",
      name: "John Student",
      role: "student",
      avatar: "👨‍🎓",
    },
    {
      id: 2,
      email: "teacher@example.com",
      password: "teacher123",
      name: "Sarah Teacher",
      role: "teacher",
      avatar: "👨‍🏫",
    },
    {
      id: 3,
      email: "admin@example.com",
      password: "admin123",
      name: "Admin User",
      role: "admin",
      avatar: "👑",
    },
    // Demo user for AI Tutor
    {
      id: 4,
      email: "demo@example.com",
      password: "demo123",
      name: "Demo User",
      role: "student",
      avatar: "🤖",
    },
    // Demo parent account
    {
      id: 5,
      email: "parent@example.com",
      password: "parent123",
      name: "Parent User",
      role: "parent",
      avatar: "👪",
    },
  ];

  // Login function
  const login = (email, password) => {
    // Find user in demo database
    const foundUser = demoUsers.find(
      (user) => user.email === email && user.password === password
    );

    if (foundUser) {
      const userData = {
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
        role: foundUser.role,
        avatar: foundUser.avatar,
        token: "demo_token_" + Date.now(),
      };

      setUser(userData);
      localStorage.setItem("ai_tutor_user", JSON.stringify(userData));
      return { success: true, user: userData };
    } else {
      return { success: false, message: "Invalid email or password" };
    }
  };

  // Register function (simplified)
  const register = (userData) => {
    const newUser = {
      id: Date.now(),
      ...userData,
      role: userData.role || "student",
      avatar: userData.avatar || "👤",
    };

    setUser(newUser);
    localStorage.setItem("ai_tutor_user", JSON.stringify(newUser));
    return { success: true, user: newUser };
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("ai_tutor_user");
  };

  // Check if user is logged in on app load
  useEffect(() => {
    const checkAuth = () => {
      try {
        const savedUser = localStorage.getItem("ai_tutor_user");
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (error) {
        console.error("Error loading saved user:", error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Value to provide to context
  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
