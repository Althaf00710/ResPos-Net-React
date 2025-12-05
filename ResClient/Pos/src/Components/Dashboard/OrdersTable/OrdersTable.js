import React, { useEffect, useState } from 'react';
import styles from './OrdersTable.module.css';
import { getNotDoneToday } from '../../../Api/OrderApi';

const OrdersTable = () => {
    const [orders, setOrders] = useState([]); 
    const [loading, setLoading] = useState(true); 
    const [error, setError] = useState(null); 

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await getNotDoneToday(); 
                setOrders(response); 
            } catch (err) {
                setError(err.message); 
            } finally {
                setLoading(false); 
            }
        };

        fetchOrders(); 
    }, []); 
    if (loading) {
        return <div>Loading...</div>; 
    }

    if (error) {
        return <div>Error: {error}</div>; 
    }

    return (
        <table className={styles.ordersTable}>
            <thead>
                <tr>
                    <th>Order No</th>
                    <th>Customer Name</th>
                    <th className={styles.right}>Total</th> 
                    <th className={styles.center}>Ordered Time</th> 
                    <th className={styles.center}>Status</th> 
                </tr>
            </thead>
            <tbody>
                {orders.slice().reverse().map((order) => (
                    <tr key={order.orderIdentifier}> 
                        <td>{order.orderIdentifier}</td>
                        <td>{order.customerName}</td>
                        <td className={styles.right}>{order.total.toFixed(2)}</td> 
                        <td className={styles.center}>{new Date(order.orderedTime).toLocaleString()}</td> 
                        <td className={styles.center}>{order.status}</td> 
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default OrdersTable;
