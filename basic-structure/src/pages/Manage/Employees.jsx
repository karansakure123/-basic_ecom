import {useLocation} from "react-router-dom";

const Employees = () => {
    const navigate = useLocation();

    return (
        <div className="section">
            <div className="section-header">
                <h1 className="title">Employees</h1>
            </div>
            <p className="path-name">{navigate.pathname}</p>
        </div>
    )
}

export default Employees;