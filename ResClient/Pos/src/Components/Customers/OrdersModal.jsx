import React, { useState } from 'react';
import Modal from 'react-modal';
import styles from './OrdersModal.module.css';

const OrdersModal = ({ isOpen, onClose, title, orders }) => {
  const [expandedOrderId, setExpandedOrderId] = useState(null); 

  const toggleOrderItems = (orderId) => {
    if (expandedOrderId === orderId) {
      setExpandedOrderId(null); 
    } else {
      setExpandedOrderId(orderId); 
    }
  };

  const getOrderMethod = (method) => {
    switch (method) {
      case 0:
        return 'InStore';
      case 1:
        return 'Web';
      default:
        return 'Unknown';
    }
  };

  const getOrderType = (type) => {
    switch (type) {
      case 0:
        return 'Delivery';
      case 1:
        return 'TakeAway';
      case 2:
        return 'DineIn';
      default:
        return 'Unknown';
    }
  };

  // Function to get the background color based on status
  const getStatusColor = (status) => {
    switch (status) {
      case 'Done':
        return '#95a5a6';
      case 'Pending':
        return '#f39c12';
      case 'Confirmed':
        return '#3498db';
      case 'Preparing':
        return '#e67e22';
      case 'Serving':
        return '#27ae60';
      default:
        return '#000'; // Default color
    }
  };

  const customStyles = {
    overlay: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)', 
    },
    content: {
      width: '60%',  
      height: '70%', 
      position: 'relative',
      inset: 'auto', 
      padding: '20px', 
    },
  };

  return (
    <Modal isOpen={isOpen} onRequestClose={onClose} contentLabel={title} style={customStyles}>
      <button onClick={onClose} className={styles.closeButton}>
        &times;
      </button>

      <h2 className={styles.modalTitle}>{title}</h2>
      <div className={styles.ordersTableContainer}>
        <table className={styles.ordersTable}>
          <thead>
            <tr>
              <th>Order No</th>
              <th>Total (Rs.)</th>
              <th>Method</th>
              <th>Type</th>
              <th>Status</th>
              <th>View</th>
            </tr>
          </thead>
          <tbody>
            {orders && orders.length > 0 ? (
              orders.map((order) => (
                <React.Fragment key={order.id}>
                  <tr className={styles.ordersTableRow}>
                    <td>{order.orderIdentifier}</td>
                    <td>{(order.totalAmount).toFixed(2)}</td>
                    <td>{getOrderMethod(order.orderMethod)}</td>
                    <td>{getOrderType(order.orderType)}</td>
                    
                    {/* Apply the background color to the status text */}
                    <td>
                      <span
                        className={styles.statusText}
                        style={{ backgroundColor: getStatusColor(order.status), color: '#fff', padding: '2px 6px', borderRadius: '15px' }}
                      >
                        {order.status}
                      </span>
                    </td>
                    
                    <td>
                      <button
                        className={styles.toggleButton}
                        onClick={() => toggleOrderItems(order.id)}
                      >
                        {expandedOrderId === order.id ? '▼' : '▶'} {/* Arrow toggle button */}
                      </button>
                    </td>
                  </tr>

                  {/* Conditionally render the order items if this order is expanded */}
                  {expandedOrderId === order.id && order.orderItems && (
                    <tr>
                      <td colSpan="6">
                        <div className={styles.orderItemsContainer}>
                          <h4>Order Items</h4>
                          <ul>
                            {order.orderItems.map((item) => (
                              <li key={item.orderItemId} className={styles.orderItem}>
                                <span>{item.foodItemName}</span>
                                <span>Qty: {item.quantity}</span>
                                <span>Price: Rs. {item.price.toFixed(2)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            ) : (
              <tr>
                <td colSpan="6" className={styles.noOrdersMessage}>
                  No orders available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Modal>
  );
};

export default OrdersModal;
