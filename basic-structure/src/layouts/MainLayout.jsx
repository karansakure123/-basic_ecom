import Sidebar from '../components/Sidebar.jsx';
import Navbar from '../components/Navbar.jsx';

const MainLayout = ({children}) => {
    return (
        <div className="main-layout">
            <div className="side">
                <Sidebar />
            </div>
            <div className="container">
                <div className="navbar">
                    <Navbar />
                </div>
                <div className="hero">
                    {children}
                </div>
            </div>
        </div>
    )
}

export default MainLayout;