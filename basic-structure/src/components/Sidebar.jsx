import {Link} from 'react-router-dom'
import {useState} from 'react'

const Sidebar = () => {

    const [isCollapsed, setIsCollapsed] = useState(false);

    const toggleCollapse = () => setIsCollapsed(!isCollapsed);

    return (
        <div className="sidebar">
            <div className="main-title"><h1>Demo ERP</h1></div>
            <div className="links">
                    <Link className="navbar-item" to="/">Dashboard</Link>
                    <div className="navbar-item" onClick={toggleCollapse} style={{cursor: "pointer"}}>Manage</div>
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
                <button className="btn-logout">Logout</button>
            </div>
        </div>
    )
}

export default Sidebar;