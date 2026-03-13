import Sidebar from '../components/Sidebar.jsx';
  
const MainLayout = ({children}) => {
    return (
        <div className="main-layout">
            <div className="side">
                <Sidebar />
            </div>
            <div className="container">
                 
                <div className="hero">
                    {children}
                </div>
            </div>
        </div>
    )
}

export default MainLayout;