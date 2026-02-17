import {BrowserRouter, Routes, Route} from 'react-router-dom';
import MainLayout from "../layouts/MainLayout.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import Customers from "../pages/Manage/Customers.jsx";
import Products from "../pages/Manage/Products.jsx";
import Orders from "../pages/Manage/Orders.jsx";
import Employees from "../pages/Manage/Employees.jsx";
import Billing from "../pages/Billing.jsx";
import Reports from "../pages/Reports.jsx";

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<MainLayout children={<Dashboard />} />} />
                <Route path="/customers" element={<MainLayout children={<Customers />} />} />
                <Route path="/products" element={<MainLayout children={<Products />} />} />
                <Route path="/orders" element={<MainLayout children={<Orders />} />} />
                <Route path="/employees" element={<MainLayout children={<Employees />} />} />
                <Route path="/billing" element={<MainLayout children={<Billing />} />} />
                <Route path="/reports" element={<MainLayout children={<Reports />} />} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;