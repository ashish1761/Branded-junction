
import React from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import LoginScreen from "../screen/LoginScreen";
import DashboardScreen from "../screen/DashboardScreen";
import InwardMaterialScreen from "../screen/InwardMaterialScreen";
import SalesMaterialScreen from "../screen/SalesMaterialScreen";

// --------------------------------------------------
// PROTECTED ROUTE
// --------------------------------------------------

const ProtectedRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (isLoggedIn !== "true") {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// --------------------------------------------------
// NAVIGATION
// --------------------------------------------------

const Nav = () => {
  return (
    <Routes>

      {/* LOGIN */}
      <Route
        path="/login"
        element={<LoginScreen />}
      />

      {/* DASHBOARD */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardScreen />
          </ProtectedRoute>
        }
      />

      {/* INWARD MATERIAL */}
      <Route
        path="/inward"
        element={
          <ProtectedRoute>
            <InwardMaterialScreen />
          </ProtectedRoute>
        }
      />

      {/* SALES MATERIAL */}
      <Route
        path="/sales"
        element={
          <ProtectedRoute>
            <SalesMaterialScreen />
          </ProtectedRoute>
        }
      />

      {/* DEFAULT */}
      <Route
        path="/"
        element={
          <Navigate
            to={
              localStorage.getItem("isLoggedIn") === "true"
                ? "/dashboard"
                : "/login"
            }
            replace
          />
        }
      />

      {/* INVALID ROUTE */}
      <Route
        path="*"
        element={
          <Navigate
            to={
              localStorage.getItem("isLoggedIn") === "true"
                ? "/dashboard"
                : "/login"
            }
            replace
          />
        }
      />

    </Routes>
  );
};

export default Nav;