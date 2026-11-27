import { Routes, Route, Navigate } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";

import Dashboard from "../pages/Dashboard/Dashboard";

import Login from "../pages/Login/Login";

import ProtectedRoute from "../auth/ProtectedRoute";

export default function AppRoutes(){

    return(

        <Routes>

            <Route

                path="/login"

                element={<Login/>}

            />

            <Route

                element={

                    <ProtectedRoute>

                        <DashboardLayout/>

                    </ProtectedRoute>

                }

            >

                <Route

                    path="/dashboard"

                    element={<Dashboard/>}

                />

            </Route>

            <Route

                path="*"

                element={<Navigate to="/login"/>}

            />

        </Routes>

    )

}