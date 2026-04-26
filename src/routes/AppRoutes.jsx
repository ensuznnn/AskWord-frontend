import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import ProtectedRoute from "@/features/auth/ui/ProtectedRoute";
import GuestRoute from "@/features/auth/ui/GuestRoute";

import GlobalLoader from "@/shared/components/GlobalLoader";

/* PUBLIC */
const Home = lazy(() => import("@/pages/Home"));
const Words = lazy(() => import("@/pages/Words"));
const WordDetail = lazy(() => import("@/pages/WordDetail"));
const AskYourWord = lazy(() => import("@/pages/AskYourWord"));
const AnswerWord = lazy(() => import("@/pages/AnswerWord"));

/* AUTH PAGES */
const Login = lazy(() => import("@/pages/Login"));
const Register = lazy(() => import("@/pages/Register"));
const ForgotPassword = lazy(() => import("@/pages/ForgotMyPassword"));
const ResetPassword = lazy(() => import("@/pages/ResetPassword"));
const ChangePassword = lazy(() => import("@/pages/ChangePassword"));

/* PROTECTED */
const Profile = lazy(() => import("@/pages/Profile"));
const Notifications = lazy(() => import("@/pages/Notifications"));
const MyWordsPage = lazy(() => import("@/pages/Words"));
const EditWord = lazy(() => import("@/pages/EditWord"));

/* 404 */
const NotFound = lazy(() => import("@/pages/NotFound"));

export default function AppRoutes() {
  return (
    <Suspense fallback={<GlobalLoader />}>
      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<Home />} />
        <Route path="/words" element={<Words />} />
        <Route path="/words/:id" element={<WordDetail />} />
        <Route path="/ask-your-word" element={<AskYourWord />} />
        <Route path="/answer-word" element={<AnswerWord />} />

        {/* GUEST ONLY */}
        <Route
          path="/login"
          element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          }
        />

        <Route
          path="/register"
          element={
            <GuestRoute>
              <Register />
            </GuestRoute>
          }
        />

        <Route
          path="/forgot-password"
          element={
            <GuestRoute>
              <ForgotPassword />
            </GuestRoute>
          }
        />

        <Route
          path="/auth/reset-password"
          element={
            <GuestRoute>
              <ResetPassword />
            </GuestRoute>
          }
        />

        {/* PROTECTED */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-words"
          element={
            <ProtectedRoute>
              <MyWordsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          }
        />

        <Route
          path="/words/edit/:id"
          element={
            <ProtectedRoute>
              <EditWord />
            </ProtectedRoute>
          }
        />

        <Route
          path="/change-password"
          element={
            <ProtectedRoute>
              <ChangePassword />
            </ProtectedRoute>
          }
        />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
