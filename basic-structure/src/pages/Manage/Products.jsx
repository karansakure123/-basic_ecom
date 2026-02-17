import {useLocation} from "react-router-dom";

const Products = () => {
    const navigate = useLocation();
    return (
        <div className="section">
            <div className="section-header">
                <h1 className="title">Billing</h1>
            </div>
            <p className="path-name">{navigate.pathname}</p>
        </div>
    )
}

export default Products;