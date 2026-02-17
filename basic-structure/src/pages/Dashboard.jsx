import { useLocation } from "react-router-dom";
import { useState, useEffect } from 'react';
import { AgGridReact } from "ag-grid-react";
import axios from "axios";
import getProducts from "../api/productsApi.js";

const Dashboard = () => {
    const navigate = useLocation();

    const [rowData, setRowData] = useState([]);
    const [colDefs, setColDefs] = useState([
        { field: "make" },
        { field: "model" },
        { field: "price" },
        { field: "electric" }
    ]);

    useEffect(() => {
        console.log(getProducts)
        axios.get("http://localhost:5000/products")
            .then(res => {
                setRowData(res.data);
            })
            .catch(err => {
                console.error(err);
            });
    }, []);

    return (
        <div className="section">
            <div className="section-header">
                <h1 className="title">Dashboard</h1>
            </div>

            <p className="path-name">{navigate.pathname}</p>

            <div className="ag-theme-alpine" style={{ height: 400, width: '50%' }}>
                <div style={{ height: 500 }}>
                    <AgGridReact
                        rowData={rowData}
                        columnDefs={colDefs}
                    />
                </div>
            </div>
        </div>
    )
}

export default Dashboard;
