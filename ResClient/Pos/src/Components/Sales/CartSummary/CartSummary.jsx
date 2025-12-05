import React, { useEffect, useState } from 'react';
import Modal from 'react-modal';
import styles from './CartSummary.module.css';
import { fetchCustomers } from '../../../Api/CustomerApi';
import { fetchCustomerAddressById } from '../../../Api/CustomerAddressApi';

const CartSummary = ({
  totalItems,
  subTotal,
  serviceCharge,
  deliveryFee,
  finalAmount,
  totalPaid,
  cash,
  setCash,
  card,
  setCard,
  deposit,
  setDeposit,
  orderType,
  setOrderType,
  selectedCustomer,
  setSelectedCustomer,
  notice,
  setNotice,
}) => {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false); // New state for address modal
  const [customers, setCustomers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [addresses, setAddresses] = useState([]); // New state to store addresses

  useEffect(() => {
    const loadCustomers = async () => {
      try {
        const customersData = await fetchCustomers();
        setCustomers(customersData);
        setFilteredCustomers(customersData);
      } catch (error) {
        console.error('Error fetching customers:', error);
      }
    };

    loadCustomers();
  }, []);

  useEffect(() => {
    const filtered = customers.filter(
      (customer) =>
        customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.phonenumber.includes(searchQuery)
    );
    setFilteredCustomers(filtered);
  }, [searchQuery, customers]);

  const handlePaymentChange = (setter) => (e) => {
    setter(parseFloat(e.target.value) || 0);
  };

  const handleCustomerSelect = (customer) => {
    setSelectedCustomer(customer);
    setIsCustomerModalOpen(false);
  };

  const handleNoteChange = (e) => {
    setNotice(e.target.value);
  };

  const handleAddressSelect = async () => {
    if (selectedCustomer) {
      try {
        const addressData = await fetchCustomerAddressById(selectedCustomer.id);
        setAddresses(addressData); // Store fetched addresses in state
        setIsAddressModalOpen(true); // Open address modal
      } catch (error) {
        console.error('Error fetching customer addresses:', error);
      }
    }
  };

  return (
    <div className={styles.cartSummary}>
      <table className={styles.cartSummaryTable}>
        <tbody>
          <tr className={styles.cartSummaryRowOdd}>
            <td colSpan={2} className={styles.cartSummaryCellRight}>
              <div className={styles.radioGroup}>
                {['DineIn', 'TakeAway', 'Delivery'].map((type) => (
                  <label key={type}>
                    <input
                      type="radio"
                      name="orderType"
                      value={type}
                      checked={orderType === type}
                      onChange={() => setOrderType(type)}
                    />
                    {type.replace(/([A-Z])/g, ' $1').trim()}
                  </label>
                ))}
              </div>
            </td>
          </tr>
          <tr>
            <td className={styles.cartSummaryCell}>Total Items:</td>
            <td className={styles.cartSummaryCellRight}>{totalItems}</td>
          </tr>
          <tr className={styles.cartSummaryRowOdd}>
            <td className={styles.cartSummaryCell}>Sub Total:</td>
            <td className={styles.cartSummaryCellRight}>Rs. {subTotal.toFixed(2)}</td>
          </tr>
          {orderType === 'DineIn' && (
            <tr>
              <td className={styles.cartSummaryCell}>Service Charge:</td>
              <td className={styles.cartSummaryCellRight}>Rs. {serviceCharge.toFixed(2)}</td>
            </tr>
          )}
          {orderType === 'Delivery' && (
            <tr>
              <td className={styles.cartSummaryCell}>Delivery Fee:</td>
              <td className={styles.cartSummaryCellRight}>Rs. {deliveryFee.toFixed(2)}</td>
            </tr>
          )}
          <tr className={styles.cartSummaryRowOdd}>
            <td className={styles.cartSummaryCell}>Final Amount:</td>
            <td className={styles.cartSummaryCellRight}>Rs. {finalAmount.toFixed(2)}</td>
          </tr>
          <tr>
            <td className={styles.cartSummaryCell}>Total Paid:</td>
            <td className={styles.cartSummaryCellRight}>
              <button className={styles.totalPaidButton} onClick={() => setIsPaymentModalOpen(true)}>
                Rs. {totalPaid.toFixed(2)}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      <div>
        <div className={styles.summarybtn}>
          <button className={styles.noteButton} onClick={() => setIsNoteModalOpen(true)}>
            {notice ? 'Edit Note' : 'Add Note'}
          </button>
          <button className={styles.customerSelectButton} onClick={() => setIsCustomerModalOpen(true)}>
            {selectedCustomer ? selectedCustomer.name : 'Customer'}
          </button>
        </div>

        {orderType === 'Delivery' && selectedCustomer && (
          <button className={styles.addressSelectButton} onClick={handleAddressSelect}>
            {selectedCustomer ? 'Select Address' : 'Address'}
          </button>
        )}
      </div>

      {/* Payment Modal */}
      <Modal
        isOpen={isPaymentModalOpen}
        onRequestClose={() => setIsPaymentModalOpen(false)}
        contentLabel="Payment Details"
        className={styles.paymentModal}
        overlayClassName={styles.modalOverlay}
      >
        <h2 className={styles.paymentTitle}>Payment Details</h2>
        <div className={styles.paymentFields}>
          {[
            { label: 'Cash', value: cash, setter: setCash },
            { label: 'Card', value: card, setter: setCard },
            { label: 'Deposit', value: deposit, setter: setDeposit },
          ].map((payment, index) => (
            <div className={styles.paymentField} key={index}>
              <label>{payment.label}:</label>
              <input
                type="number"
                min="0"
                value={payment.value}
                onChange={handlePaymentChange(payment.setter)}
                className={styles.paymentInput}
              />
            </div>
          ))}
        </div>
        <div className={styles.balanceField}>
          <label>Balance:</label>
          <span>Rs. {(cash + card + deposit - finalAmount).toFixed(2)}</span>
        </div>
      </Modal>

      {/* Customer Modal */}
      <Modal
        isOpen={isCustomerModalOpen}
        onRequestClose={() => setIsCustomerModalOpen(false)}
        contentLabel="Select Customer"
        className={styles.customerModal}
        overlayClassName={styles.modalOverlay}
      >
        <h2 className={styles.customerTitle}>Select Customer</h2>
        <input
          type="text"
          placeholder="Search by name or phone number"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.customerSearchInput}
        />
        <div className={styles.customerList}>
          {filteredCustomers.length > 0 ? (
            <table className={styles.customerTable}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Phone Number</th>
                  <th>Select</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>{customer.name}</td>
                    <td>{customer.phonenumber}</td>
                    <td>
                      <button onClick={() => handleCustomerSelect(customer)} className={styles.customerSelectButton2}>
                        Select
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className={styles.noCustomers}>No customers available</div>
          )}
        </div>
        <button className={styles.customerCloseButton} onClick={() => setIsCustomerModalOpen(false)}>
          Close
        </button>
      </Modal>

      {/* Address Modal */}
      <Modal
        isOpen={isAddressModalOpen}
        onRequestClose={() => setIsAddressModalOpen(false)}
        contentLabel="Select Address"
        className={styles.addressModal}
        overlayClassName={styles.modalOverlay}
      >
        <button className={styles.addressCloseButton} onClick={() => setIsAddressModalOpen(false)}>
          X
        </button>
        <div className={styles.addressList}>
          {addresses.length > 0 ? (
            <table className={styles.addressTable}>
              <thead>
                <tr>
                  <th>Address Name</th>
                  <th>Details</th>
                  <th>Select</th>
                </tr>
              </thead>
              <tbody>
                {addresses.map((address) => (
                  <tr key={address.id}>
                    <td>{address.addressName}</td>
                    <td>{`${address.no}, ${address.street}, ${address.city}`}</td>
                    <td>
                      <button onClick={() => {}} className={styles.addressSelectButton2}>
                        Select
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className={styles.noAddresses}>No addresses available</div>
          )}
        </div>
        
      </Modal>

      {/* Notice Modal */}
      <Modal
        isOpen={isNoteModalOpen}
        onRequestClose={() => setIsNoteModalOpen(false)}
        contentLabel="Add Notice"
        className={styles.modal}
        overlayClassName={styles.modalOverlay}
      >
        <h2>Notice</h2>
        <textarea
          className={styles.noticeInput}
          value={notice}
          onChange={handleNoteChange}
          placeholder="Enter any special instructions or notes here..."
        />
        <button className={styles.closeButton} onClick={() => setIsNoteModalOpen(false)}>
          Close
        </button>
      </Modal>
    </div>
  );
};

export default CartSummary;
