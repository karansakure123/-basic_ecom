import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsAuthenticated } from '../store/slices/authSlice';
import MainLayout from "../layouts/MainLayout.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import Customers from "../pages/Manage/Customers.jsx";
import Products from "../pages/Manage/Products.jsx";
import Orders from "../pages/Manage/Orders.jsx";
import Employees from "../pages/Manage/Employees.jsx";
import Billing from "../pages/Billing.jsx";
import Reports from "../pages/Reports.jsx";
import Login from "../pages/Auth/Login.jsx";
import Register from "../pages/Auth/Register.jsx";

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" />;
};

// Public Route Wrapper (redirect if already logged in)
const PublicRoute = ({ children }) => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  return isAuthenticated ? <Navigate to="/" /> : children;
};

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public Routes */}
                <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
                <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
                
                {/* Protected Routes */}
                <Route path="/" element={<ProtectedRoute><MainLayout children={<Dashboard />} /></ProtectedRoute>} />
                <Route path="/customers" element={<ProtectedRoute><MainLayout children={<Customers />} /></ProtectedRoute>} />
                <Route path="/products" element={<ProtectedRoute><MainLayout children={<Products />} /></ProtectedRoute>} />
                <Route path="/orders" element={<ProtectedRoute><MainLayout children={<Orders />} /></ProtectedRoute>} />
                <Route path="/employees" element={<ProtectedRoute><MainLayout children={<Employees />} /></ProtectedRoute>} />
                <Route path="/billing" element={<ProtectedRoute><MainLayout children={<Billing />} /></ProtectedRoute>} />
                <Route path="/reports" element={<ProtectedRoute><MainLayout children={<Reports />} /></ProtectedRoute>} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;
