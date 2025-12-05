import React, { useEffect, useState } from 'react';
import styles from './Dashboard.module.css';
import './card.css';
import Card from '../../Components/Dashboard/Card/Card.jsx';
import ChartComponent from '../../Components/Dashboard/ChartComponent/ChartComponent.js';
import OrdersTable from '../../Components/Dashboard/OrdersTable/OrdersTable.js';
import { totalSales, getOrdersTakenToday, getTop5FoodsToday, getTotalByOrderTypeToday } from '../../Api/OrderApi.js';
import { todayExpense } from '../../Api/TransactionApi.js';
import { getTodayReviewCount } from '../../Api/ReviewApi.js';

const Dashboard = () => {
    // States to store data
    const [sales, setSales] = useState(0.00);
    const [orders, setOrders] = useState(0);
    const [expense, setExpense] = useState(0.00);
    const [reviews, setReviews] = useState(0);
    const [top5Foods, setTop5Foods] = useState([]);
    const [orderTypeTotals, setOrderTypeTotals] = useState([]);

    // Fetch data when component mounts
    useEffect(() => {
        totalSales().then(data => setSales(data));
        getOrdersTakenToday().then(data => setOrders(data));
        todayExpense().then(data => setExpense(data));
        getTodayReviewCount().then(data => setReviews(data));
        getTop5FoodsToday().then(data => setTop5Foods(data));
        getTotalByOrderTypeToday().then(data => setOrderTypeTotals(data));
    }, []);

    // Prepare data for ChartComponent for top 5 foods
    const top5FoodLabels = top5Foods.map(food => food.foodItemName);
    const top5FoodQuantities = top5Foods.map(food => food.quantity);

    // Prepare data for ChartComponent for total by order type
    const orderTypeLabels = orderTypeTotals.map(order => order.orderType);
    const orderTypeAmounts = orderTypeTotals.map(order => order.totalAmount);

    return (
        <div className={styles.dashboard}>
            <header className={styles.dashboardHeader}>
                <h1>Dashboard</h1>
            </header>
            <div className={styles.dashboardContent}>
                <Card id="totalSales" title="Total Sales" amount={(sales).toFixed(2)} buttonText="Add Sales" buttonLink="/sales" />
                <Card id="totalOrders" title="Total Orders" amount={orders} buttonText="Orders" buttonLink="/pre-orders" />
                <Card id="totalExpense" title="Total Expense" amount={(expense).toFixed(2)} buttonText="Transactions" buttonLink="/other-transactions" />
                <Card id="customerReviews" title="Customer Reviews" amount={reviews} buttonText="Reviews" buttonLink="/reviews" />
            </div>

            {/* Charts Section */}
            <div className={styles.chartsContainer}>
                <div className={styles.chartSection}>
                    <h5>Top 5 Foods Ordered Today</h5>
                    <ChartComponent 
                        chartId="topSellingFoodsToday" 
                        title="Top Selling Foods Today" 
                        labels={top5FoodLabels} 
                        data={top5FoodQuantities} 
                    />
                </div>
                
                <div className={styles.chartSection}>
                    <h5>Order Types Today</h5>
                    <ChartComponent 
                        chartId="totalByOrderType" 
                        title="Total by Order Type" 
                        labels={orderTypeLabels} 
                        data={orderTypeAmounts} 
                    />
                </div>
            </div>

            <div className={styles.ordersContainer}>
                <h3>Not Delivered Today Orders</h3>
                <OrdersTable />
            </div>
        </div>
    );
};

export default Dashboard;
