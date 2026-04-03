import React, { useContext } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";

import Login from "../pages/auth/Login";
import EmployeeHome from "../pages/employee/EmployeeHome";
import MyDashboard from "../pages/employee/MyDashboard";
import DeclarationForm from "../pages/employee/DeclarationForm";
import AdminDashboard from "../pages/admin/AdminDashboard";
import NotFound from "../pages/NotFound";
import ProtectedRoute from "../components/ProtectedRoute";
import CreateUser from "../pages/admin/CreateUser";
import Users from "../pages/admin/Users";
import CreateDepartDesign from "../pages/admin/CreateDepartDesign";
import GiftApproval from "../pages/admin/GiftApproval";
import ViewDepartDesign from "../pages/admin/ViewDepartDesign";
import ViewAllGift from "../pages/admin/ViewAllGift";

const AppRoutes = () => {
    const { auth, loading } = useContext(AuthContext);
    const user = auth?.user;

    // Show loader while checking auth
    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

    return (
        <BrowserRouter>
            {/* Navbar shows for logged-in users */}
            {user && <Navbar />}

            <Routes>
                {/* Public Route */}
                <Route path="/" element={<Login />} />

                {/* Employee landing */}
                <Route
                    path="/Empdashboard"
                    element={
                        <ProtectedRoute allowedRoles={["Employee"]}>
                            <EmployeeHome />
                        </ProtectedRoute>
                    }
                />

                {/* Employee routes */}
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute allowedRoles={["Employee"]}>
                            <MyDashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/declaration"
                    element={
                        <ProtectedRoute allowedRoles={["Employee"]}>
                            <DeclarationForm />
                        </ProtectedRoute>
                    }
                />

                {/* Admin routes */}
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute allowedRoles={["HR", "HOD", "Compliance Officer"]}>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/create-user"
                    element={
                        <ProtectedRoute allowedRoles={["HR"]}>
                            <CreateUser />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/users"
                    element={
                        <ProtectedRoute allowedRoles={["HR", "HOD", "Compliance Officer"]}>
                            <Users />
                        </ProtectedRoute>
                    }
                />

                {/* Department & Designation Management */}
                <Route
                    path="/admin/create-department"
                    element={
                        <ProtectedRoute allowedRoles={["HR"]}>
                            <CreateDepartDesign />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/departments"
                    element={
                        <ProtectedRoute allowedRoles={["HR"]}>
                            <ViewDepartDesign />
                        </ProtectedRoute>
                    }
                />

                {/* Gift Approve or Reject */}
                <Route
                    path="/admin/gift-approvals"
                    element={
                        <ProtectedRoute allowedRoles={["HR", "HOD", "Compliance Officer"]}>
                            <GiftApproval />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/view-all-gifts"
                    element={
                        <ProtectedRoute allowedRoles={["HR", "HOD", "Compliance Officer"]}>
                            <ViewAllGift />
                        </ProtectedRoute>
                    }
                />

                {/* 404 */}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;