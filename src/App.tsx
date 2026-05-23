import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { MainLayout } from "./layouts/MainLayout";
import { LoginPage } from "./pages/auth/LoginPage";
import { RegisterPage } from "./pages/auth/RegisterPage";
import { HomePage } from "./pages/household/HomePage";
import { PaymentsPage } from "./pages/household/PaymentsPage";
import { PaymentCreatePage } from "./pages/household/PaymentCreatePage";
import { IncomesPage } from "./pages/household/IncomesPage";
import { ReportsPage } from "./pages/household/ReportsPage";
import { AnnouncementsPage } from "./pages/household/AnnouncementsPage";
import { HouseholdExpensesPage } from "./pages/household/HouseholdExpensesPage";
import { MyPerformancePage } from "./pages/household/MyPerformancePage";
import { CouncilHomePage } from "./pages/council/CouncilHomePage";
import { PendingPaymentsPage } from "./pages/council/PendingPaymentsPage";
import { PerformancePage } from "./pages/council/PerformancePage";
import { PerformanceDetailPage } from "./pages/council/PerformanceDetailPage";
import { HouseholdsPage } from "./pages/council/HouseholdsPage";
import { HouseholdFormPage } from "./pages/council/HouseholdFormPage";
import { ExpensesPage } from "./pages/council/ExpensesPage";
import { ExpenseCreatePage, IncomeCreatePage } from "./pages/council/FormsPage";
import { SettingsPage } from "./pages/council/SettingsPage";
import type { ReactNode } from "react";
import type { Role } from "./types";
import {
  AnnouncementCreatePage,
  CouncilAnnouncementsPage,
} from "./pages/council/CouncilAnnouncementsPage";
import { CouncilPaymentCreatePage } from "./pages/council/CouncilPaymentCreatePage";

function RequireAuth({ children, role }: { children: ReactNode; role?: Role }) {
  const { user, role: userRole } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && userRole !== role) {
    return <Navigate to={userRole === "council" ? "/council" : "/"} replace />;
  }
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={
            <RequireAuth role="household">
              <HomePage />
            </RequireAuth>
          }
        />
        <Route
          path="/payments"
          element={
            <RequireAuth>
              <PaymentsPage />
            </RequireAuth>
          }
        />
        <Route
          path="/payments/new"
          element={
            <RequireAuth>
              <PaymentCreatePage />
            </RequireAuth>
          }
        />
        <Route
          path="/incomes"
          element={
            <RequireAuth>
              <IncomesPage />
            </RequireAuth>
          }
        />
        <Route
          path="/expenses"
          element={
            <RequireAuth role="household">
              <HouseholdExpensesPage />
            </RequireAuth>
          }
        />
        <Route
          path="/announcements"
          element={
            <RequireAuth>
              <AnnouncementsPage />
            </RequireAuth>
          }
        />
        <Route
          path="/my-performance"
          element={
            <RequireAuth role="household">
              <MyPerformancePage />
            </RequireAuth>
          }
        />
        <Route
          path="/reports"
          element={
            <RequireAuth>
              <ReportsPage />
            </RequireAuth>
          }
        />

        <Route
          path="/council"
          element={
            <RequireAuth role="council">
              <CouncilHomePage />
            </RequireAuth>
          }
        />
        <Route
          path="/council/pending"
          element={
            <RequireAuth role="council">
              <PendingPaymentsPage />
            </RequireAuth>
          }
        />
        <Route
          path="/council/payments/new"
          element={
            <RequireAuth role="council">
              <CouncilPaymentCreatePage />
            </RequireAuth>
          }
        />
        <Route
          path="/council/performance"
          element={
            <RequireAuth role="council">
              <PerformancePage />
            </RequireAuth>
          }
        />
        <Route
          path="/council/performance/:id"
          element={
            <RequireAuth role="council">
              <PerformanceDetailPage />
            </RequireAuth>
          }
        />
        <Route
          path="/council/households"
          element={
            <RequireAuth role="council">
              <HouseholdsPage />
            </RequireAuth>
          }
        />
        <Route
          path="/council/households/new"
          element={
            <RequireAuth role="council">
              <HouseholdFormPage />
            </RequireAuth>
          }
        />
        <Route
          path="/council/households/:id/edit"
          element={
            <RequireAuth role="council">
              <HouseholdFormPage />
            </RequireAuth>
          }
        />
        <Route
          path="/council/expenses"
          element={
            <RequireAuth role="council">
              <ExpensesPage />
            </RequireAuth>
          }
        />
        <Route
          path="/council/expenses/new"
          element={
            <RequireAuth role="council">
              <ExpenseCreatePage />
            </RequireAuth>
          }
        />
        <Route
          path="/council/incomes/new"
          element={
            <RequireAuth role="council">
              <IncomeCreatePage />
            </RequireAuth>
          }
        />
        <Route
          path="/council/announcements"
          element={
            <RequireAuth role="council">
              <CouncilAnnouncementsPage />
            </RequireAuth>
          }
        />
        <Route
          path="/council/announcements/new"
          element={
            <RequireAuth role="council">
              <AnnouncementCreatePage />
            </RequireAuth>
          }
        />
        <Route
          path="/council/settings"
          element={
            <RequireAuth role="council">
              <SettingsPage />
            </RequireAuth>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
