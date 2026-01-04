import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./components/Auth/AuthProvider";

/* Layout */
import Navigation from "./components/Layout/Navigation";
import Footer from "./components/Layout/Footer";

/* Pages */
import Home from "./components/Pages/Home/HeroSection";
import AITutor from "./components/Pages/Home/AITutor";
import Courses from "./components/Pages/Home/Courses";
import CourseDetails from "./components/Pages/Home/CourseDetails";
import LiveClasses from "./components/Pages/LiveClasses";
import PracticeTests from "./components/Pages/Home/PracticeTests";
import Pricing from "./components/Pages/Home/Pricing";
import Register from "./components/Pages/Home/Register";
import Login from "./components/Pages/Home/Login";

/* Dashboards */
import StudentDashboard from "./components/Dashboard/StudentDashboard";
import TeacherDashboard from "./components/Dashboard/TeacherDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";

/* ---------- Private Route ---------- */
const PrivateRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

/* ---------- Layout Wrapper ---------- */
const Layout = ({ children }) => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation user={user} onLogout={logout} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

/* ---------- Routes ---------- */
const AppRoutes = () => {
  const { register } = useAuth();

  return (
    <Routes>
      {/* HOME (VERY IMPORTANT) */}
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />

      {/* AI Tutor */}
      <Route
        path="/ai-tutor"
        element={
          <Layout>
            <AITutor />
          </Layout>
        }
      />

      {/* COURSES */}
      <Route
        path="/courses"
        element={
          <Layout>
            <Courses />
          </Layout>
        }
      />

      {/* COURSE DETAILS */}
      <Route
        path="/course/:id"
        element={
          <Layout>
            <CourseDetails />
          </Layout>
        }
      />

      {/* LIVE CLASSES */}
      <Route
        path="/live-classes"
        element={
          <Layout>
            <LiveClasses />
          </Layout>
        }
      />

      {/* PRACTICE TESTS */}
      <Route
        path="/practice-tests"
        element={
          <Layout>
            <PracticeTests />
          </Layout>
        }
      />

      {/* PRICING */}
      <Route
        path="/pricing"
        element={
          <Layout>
            <Pricing />
          </Layout>
        }
      />

      {/* LOGIN */}
      <Route path="/login" element={<Layout><Login onLogin={register} /></Layout>} />

      {/* REGISTER */}
      <Route path="/register" element={<Layout><Register onRegister={register} /></Layout>} />

      {/* DASHBOARDS */}
      <Route
        path="/admin-dashboard"
        element={
          <PrivateRoute allowedRoles={["admin"]}>
            <AdminDashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/teacher-dashboard"
        element={
          <PrivateRoute allowedRoles={["teacher"]}>
            <TeacherDashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/student-dashboard"
        element={
          <PrivateRoute allowedRoles={["student"]}>
            <StudentDashboard />
          </PrivateRoute>
        }
      />

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
