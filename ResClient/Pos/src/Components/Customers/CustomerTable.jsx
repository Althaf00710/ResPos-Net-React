import React, { useState, useEffect } from 'react';
import { fetchCustomersOrders, createCustomer } from '../../Api/CustomerApi';
import AddressesModal from './AddressesModal';
import OrdersModal from './OrdersModal';
import styles from './CustomerTable.module.css';
import AddButton from '../Common/AddButton/AddButton';
import RegisterModal from './RegisterModal';

function CustomerTable() {
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [addressesModalData, setAddressesModalData] = useState({ title: '', content: '' });
  const [isAddressesModalOpen, setIsAddressesModalOpen] = useState(false);
  const [isOrdersModalOpen, setIsOrdersModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [selectedOrders, setSelectedOrders] = useState([]);

  useEffect(() => {
    fetchCustomersOrders()
      .then(response => {
        setCustomers(response);
        setFilteredCustomers(response);
      })
      .catch(error => console.error('Error fetching customers:', error));
  }, []);

  const getTotalOrders = (orders) => (orders ? orders.length : 0);
  const getAddressCount = (addresses) => (addresses ? addresses.length : 0);

  const openAddressesModal = (customer) => {
    setAddressesModalData({
      title: `${customer.name}'s Addresses`,
      addresses: customer.addresses || [],
    });
    setIsAddressesModalOpen(true);
  };

  const openOrdersModal = (customer) => {
    setSelectedOrders(customer.orders || []); // Set selected customer's orders
    setIsOrdersModalOpen(true);
  };

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchQuery(value);

    const filtered = customers.filter((customer) =>
      customer.name.toLowerCase().includes(value) ||
      customer.phonenumber.toLowerCase().includes(value) ||
      customer.email.toLowerCase().includes(value)
    );

    setFilteredCustomers(filtered);
  };

  const handleRegisterCustomer = (newCustomer) => {
    createCustomer(newCustomer)
      .then((response) => {
        const customerData = {
          ...response,
          name: response.name || newCustomer.name,
          phonenumber: response.phonenumber || newCustomer.phonenumber,
          email: response.email || newCustomer.email,
          addresses: response.addresses || [],
          orders: response.orders || [],
        };

        setCustomers([...customers, customerData]);
        setFilteredCustomers([...customers, customerData]);
        setIsRegisterModalOpen(false);
      })
      .catch((error) => console.error('Error creating customer:', error));
  };

  return (
    <div className={styles.customerTableContainer}>
      <h1 className={styles.customerTableTitle}>Customers</h1>

      <div className={styles.searchBarContainer}>
        <AddButton onClick={() => setIsRegisterModalOpen(true)} />
        <input
          type="text"
          placeholder="Search by name, phone number, or email"
          value={searchQuery}
          onChange={handleSearch}
          className={styles.searchInput}
        />
      </div>

      <div className={styles.customerTable}>
        <table className={styles.customerTableContent}>
          <thead className={styles.customerTableHeader}>
            <tr>
              <th className={styles.customerTableHeaderCell}>No</th>
              <th className={styles.customerTableHeaderCell}>Name</th>
              <th className={styles.customerTableHeaderCell}>Phone Number</th>
              <th className={styles.customerTableHeaderCell}>Email</th>
              <th className={styles.customerTableHeaderCell}>Address</th>
              <th className={styles.customerTableHeaderCell}>Orders</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((customer, index) => (
                <tr key={customer.id} className={styles.customerTableRow}>
                  <td className={styles.customerTableCell}>{index + 1}</td>
                  <td className={styles.customerTableCell}>{customer.name}</td>
                  <td className={styles.customerTableCell}>{customer.phonenumber}</td>
                  <td className={styles.customerTableCell}>{customer.email}</td>
                  <td
                    className={`${styles.customerAddressCount}`}
                    onClick={() => openAddressesModal(customer)}
                  >
                    {getAddressCount(customer.addresses)}
                  </td>
                  <td
                    className={`${styles.customerOrdersCount}`}
                    onClick={() => openOrdersModal(customer)}
                  >
                    {getTotalOrders(customer.orders)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className={styles.noCustomersMessage}>
                  No customers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <AddressesModal
        isOpen={isAddressesModalOpen}
        onClose={() => setIsAddressesModalOpen(false)}
        title={addressesModalData.title}
        addresses={addressesModalData.addresses}
      />

      <OrdersModal
        isOpen={isOrdersModalOpen}
        onClose={() => setIsOrdersModalOpen(false)}
        title="Customer Orders"
        orders={selectedOrders} // Pass selected orders to the modal
      />

      <RegisterModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        onSubmit={handleRegisterCustomer}
      />
    </div>
  );
}

export default CustomerTable;
