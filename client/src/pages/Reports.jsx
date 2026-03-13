import {useLocation} from "react-router-dom";

const Reports = () => {
    const navigate = useLocation();
    return (
        <div className="section">
            <div className="section-header">
                <h1 className="title">Reports</h1>
            </div>
            <p className="path-name">{navigate.pathname}</p>
        </div>
    )
}

export default Reports;