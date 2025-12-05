import React, { useState, useEffect, useRef } from 'react';
import { fetchOrders, updateOrderStatus } from '../../Api/OrderApi';
import styles from './PreOrders.module.css';
import DateRangePicker from '../../Components/Common/DateRangePicker/DateRangePicker';
import Modal from 'react-modal';
import Dropdown from '../../Components/Common/Dropdown/Dropdown';
Modal.setAppElement('#root');

function PreOrders() {
  const today = new Date();
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [fromDate, setFromDate] = useState(today);
  const [toDate, setToDate] = useState(today);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [orderIdentifier, setOrderIdentifier] = useState('');
  const [selectedOrderType, setSelectedOrderType] = useState('');
  const [selectedOrderMethod, setSelectedOrderMethod] = useState('');
  const modalRef = useRef(null); 

  const statusOrder = ['Pending', 'Confirmed', 'Preparing', 'Serving', 'Done'];

  const orderTypeOptions = [
    { id: '', name: 'All' },
    { id: 'DineIn', name: 'Dine In' },
    { id: 'Take Away', name: 'Take Away' },
    { id: 'Delivery', name: 'Delivery' },
  ];

  const orderMethodOptions = [
    { id: '', name: 'All' },
    { id: 'In Store', name: 'In Store' },
    { id: 'Web', name: 'Web' },
  ];

  // Fetch orders when date range changes
  useEffect(() => {
    if (fromDate && toDate) {
      fetchOrders(fromDate, toDate)
        .then((data) => {
          setOrders(data);
          setFilteredOrders(data); // Set both orders and filteredOrders initially
        })
        .catch((error) => {
          console.error('Error fetching orders:', error);
        });
    }
  }, [fromDate, toDate]);

  // Apply filters to the orders
  useEffect(() => {
    let filtered = [...orders];

    if (orderIdentifier) {
      filtered = filtered.filter((order) =>
        order.orderIdentifier.toLowerCase().includes(orderIdentifier.toLowerCase())
      );
    }

    if (selectedOrderType) {
      filtered = filtered.filter((order) => order.orderType === selectedOrderType);
    }

    if (selectedOrderMethod) {
      filtered = filtered.filter((order) => order.orderMethod === selectedOrderMethod);
    }

    setFilteredOrders(filtered);
  }, [orderIdentifier, selectedOrderType, selectedOrderMethod, orders]);

  // Handle modal open and close
  const openModal = (order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedOrder(null);
  };

  // Apply date range selection
  const handleApplyDateRange = (start, end) => {
    setFromDate(start);
    setToDate(end);
    setIsDatePickerOpen(false); // Close date picker after applying
  };

  // Handle outside click to close the date picker modal
  const handleClickOutside = (event) => {
    if (modalRef.current && !modalRef.current.contains(event.target)) {
      setIsDatePickerOpen(false); // Close the date picker if clicked outside
    }
  };

  useEffect(() => {
    if (isDatePickerOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDatePickerOpen]);

  // Handle status click and cycle through statuses
  const handleStatusClick = async (orderId, currentStatus) => {
    if (currentStatus === 'Done') return; // Prevent status change if the status is "Done"
  
    const currentIndex = statusOrder.indexOf(currentStatus);
    const nextIndex = (currentIndex + 1) % statusOrder.length;
    const nextStatus = statusOrder[nextIndex];
  
    try {
      // Send new status to backend
      await updateOrderStatus(orderId, nextStatus);
  
      // Update local state with new status
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order.id === orderId ? { ...order, status: nextStatus } : order
        )
      );
    } catch (error) {
      console.error('Error updating order status:', error);
    }
  };

  return (
    <div className={styles.preOrdersContainer}>
      <h1>Pre Orders</h1>

      {/* Date Range Picker */}
      <div className={styles.filters}>
        <div className={styles.datePicker}>
          <span className={styles.dateText} onClick={() => setIsDatePickerOpen(true)}>
            {`${fromDate.toLocaleDateString()} - ${toDate.toLocaleDateString()}`}
          </span>
          {isDatePickerOpen && (
            <div ref={modalRef} className={styles.datePickerModal}>
              <DateRangePicker
                startDate={fromDate}
                endDate={toDate}
                onApply={handleApplyDateRange}
              />
            </div>
          )}
        </div>

        {/* Search by Order Identifier */}
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search by Order Identifier"
          value={orderIdentifier}
          onChange={(e) => setOrderIdentifier(e.target.value)}
        />

        {/* Dropdowns for Order Type and Order Method */}
        <Dropdown
          label="Order Type"
          options={orderTypeOptions}
          value={selectedOrderType}
          onChange={(e) => setSelectedOrderType(e.target.value)}
        />
        <Dropdown
          label="Order Method"
          options={orderMethodOptions}
          value={selectedOrderMethod}
          onChange={(e) => setSelectedOrderMethod(e.target.value)}
        />
      </div>

      {/* Order Table */}
      <table className={styles.orderTable}>
        <thead>
          <tr>
            <th>Order Identifier</th>
            <th>Order Date</th>
            <th>Customer Name</th>
            <th>Total</th>
            <th>Status</th>
            <th>Order Type</th>
            <th>Order Method</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
            {filteredOrders.slice().reverse().map((order) => (
                <tr key={order.id}>
                <td>{order.orderIdentifier}</td>
                <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                <td>{order.customerName}</td>
                <td>{order.total.toFixed(2)}</td>
                <td
                    className={styles.status}
                    onClick={() => handleStatusClick(order.id, order.status)}
                    style={{
                        cursor: order.status === 'Done' ? 'not-allowed' : 'pointer',
                        color: order.status === 'Done' ? '#95a5a6' : 
                            order.status === 'Pending' ? '#f39c12' :
                            order.status === 'Confirmed' ? '#3498db' :
                            order.status === 'Preparing' ? '#e67e22' :
                            order.status === 'Serving' ? '#27ae60' : '#000'
                    }}
                >
                    {order.status}
                </td>
                <td>{order.orderType}</td>
                <td>{order.orderMethod}</td>
                <td>
                    <button onClick={() => openModal(order)}>View</button>
                </td>
                </tr>
            ))}
        </tbody>
      </table>

      {/* Modal to show order details */}
      {selectedOrder && (
        <Modal
          isOpen={isModalOpen}
          onRequestClose={closeModal}
          contentLabel="Order Details"
          className={styles.modal}
        >
          <h2>Order Details - {selectedOrder.orderIdentifier}</h2>
          <table className={styles.detailsTable}>
            <tbody>
              <tr>
                <th>Customer</th>
                <td>{selectedOrder.customerName} | {selectedOrder.customerPhoneNumber}</td>
              </tr>
              <tr>
                <th>Order Method</th>
                <td>{selectedOrder.orderType} | {selectedOrder.orderMethod}</td>
              </tr>
              <tr>
                <th>Notice</th>
                <td>{selectedOrder.notice || 'N/A'}</td>
              </tr>
              <tr>
                <th>Order Items</th>
                <td>
                  <ul>
                    {selectedOrder.orderItems.map((item, index) => (
                      <li key={index}>
                        {item.foodItemName} - {item.quantity} x {item.price}
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
              <tr>
                <th>Total</th>
                <td>{selectedOrder.total.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>

          <button onClick={closeModal}>Close</button>
        </Modal>
      )}
    </div>
  );
}

export default PreOrders;
