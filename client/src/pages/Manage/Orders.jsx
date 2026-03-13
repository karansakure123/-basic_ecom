import {useLocation} from "react-router-dom";
import {useEffect, useState} from "react"
import {AgGridReact} from "ag-grid-react";
import getOrders from '../../api/ordersApi.js'

const Orders = () => {
    const navigate = useLocation();

    const [cols, setcols] = useState([
        {OrderNo: "Order No."},
        {Customer: "Customer"},
        {DeliveryDate: "Delivery Date"}
    ])

    const [rows, setRows] = useState([])

    useEffect( () => {
        const fetchData = async () => {
            const data = await getOrders();
            setRows(data);
        };

        fetchData();
    }, []);

    console.log(rows);
    return (
        <div className="section">
            <div className="section-header">
                <h1 className="title">Billing</h1>
            </div>
            <p className="path-name">{navigate.pathname}</p>
        </div>
    )
}

export default Orders;