import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { logout, selectCurrentUser } from '../store/slices/authSlice';
import { toast } from 'react-toastify';

const Sidebar = () => {

    const [isCollapsed, setIsCollapsed] = useState(false);
    const user = useSelector(selectCurrentUser);
    const navigate = useNavigate()
    const toggleCollapse = () => setIsCollapsed(!isCollapsed);
    const dispatch = useDispatch();
    const handleLogout = () => {
        dispatch(logout());
        toast.success('Logout successful!');
        navigate("/login")
    }
    return (
        <div className="sidebar">
            <div className="main-title"><h1>Demo ERP</h1></div>
            <div className="links">
                <Link className="navbar-item" to="/">Dashboard</Link>
                <div className="navbar-item" onClick={toggleCollapse} style={{ cursor: "pointer" }}>Manage</div>
                {isCollapsed && <div className="sub-links">
                    <Link className="navbar-item" to="/customers">Customers</Link>
                    <Link className="navbar-item" to="/products">Products</Link>
                    <Link className="navbar-item" to="/orders">Orders</Link>
                    <Link className="navbar-item" to="/employees">Employees</Link>
                </div>}
                <Link className="navbar-item" to="/billing">Billing</Link>
                <Link className="navbar-item" to="/reports">Reports</Link>
            </div>
            <div className="about-user">
                <button className="btn-logout" onClick={handleLogout} style={{
                    background: '#dc3545',
                    color: 'white',
                    border: 'none',
                    padding: '0.5rem 1rem',
                    cursor: 'pointer',
                    borderRadius: '4px'
                }}>Logout</button>
            </div>
        </div>
    )
}

export default Sidebar;