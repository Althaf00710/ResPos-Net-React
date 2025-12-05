import React, { useState, useEffect } from 'react';
import styles from './OrderConfirmationView.module.css';
import back from './back.png';
import confirm from './confirm.png';
import delivery from './delivery.png';
import shoppingbag from './shopping-bag.png';
import takeaway from './takeaway.png';
import { getCustomerAddresses } from '../../../../API/CustomerAPI';
import { fetchCharges } from '../../../../API/AboutAPI';

const OrderConfirmationView = ({ totalAmount, onConfirmOrder, onBackToCart }) => {
  const [orderType, setOrderType] = useState('takeaway');
  const [notice, setNotice] = useState('');
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(0);
  const [deliveryChargePercentage, setDeliveryChargePercentage] = useState(0);
  const [finalAmount, setFinalAmount] = useState(totalAmount);

  useEffect(() => {
    const customerId = localStorage.getItem('customerId');
    if (customerId) {
      getCustomerAddresses(customerId)
        .then((data) => {
          setAddresses(data);
        })
        .catch((error) => {
          console.error("Error fetching addresses:", error);
        });
    }

    // Fetch the service and delivery charges
    fetchCharges()
      .then((charges) => {
        setDeliveryChargePercentage(charges.deliveryCharge); // Get delivery charge percentage
      })
      .catch((error) => {
        console.error("Error fetching charges:", error);
      });
  }, []);

  useEffect(() => {
    // Calculate the final amount based on the order type
    let calculatedAmount = totalAmount;

    if (orderType === 'delivery') {
      // Apply delivery charge as percentage
      const deliveryCharge = (totalAmount * deliveryChargePercentage) / 100;
      calculatedAmount += deliveryCharge;
    }
    
    setFinalAmount(calculatedAmount);
  }, [orderType, totalAmount, deliveryChargePercentage]);

  const handleOrderTypeChange = (event) => {
    setOrderType(event.target.value);
  };

  const handleConfirmOrder = () => {
    onConfirmOrder(orderType, notice, selectedAddressId, deliveryChargePercentage);
  };

  return (
    <div className={styles.orderConfirmationView}>
      <div className={styles.orderType}>
        <label className={styles.orderLabel}>
          <input
            type="radio"
            name="orderType"
            value="takeaway"
            checked={orderType === 'takeaway'}
            onChange={handleOrderTypeChange}
          />
          <img src={takeaway} className={styles.orderLabelImage} />
          <p className={styles.orderLabelText}>Take Away</p>
        </label>
        <label className={styles.orderLabel}>
          <input
            type="radio"
            name="orderType"
            value="delivery"
            checked={orderType === 'delivery'}
            onChange={handleOrderTypeChange}
          />
          <img src={delivery} alt="Delivery" className={styles.orderLabelImage} />
          <p className={styles.orderLabelText}>Delivery</p>
        </label>
      </div>
      {orderType === 'delivery' && (
        <div className={styles.deliveryAddress}>
          <span className={styles.deliveryAddressTitle}>Delivery Address | Delivery Fee( {deliveryChargePercentage} %): Rs. {((totalAmount * deliveryChargePercentage) / 100).toFixed(2)}</span>
          <select
            className={styles.deliveryAddressDropdown}
            value={selectedAddressId}
            onChange={(e) => setSelectedAddressId(e.target.value)}
            required
          >
            <option value="" disabled>Select your address</option>
            {addresses.map((address) => (
              <option key={address.id} value={address.id}>
                {`${address.addressName} - ${address.no}, ${address.street}, ${address.city}`}
              </option>
            ))}
          </select>
          
        </div>
      )}
      <textarea
        placeholder="Add a comment..."
        value={notice}
        onChange={(e) => setNotice(e.target.value)}
        className={styles.commentTextarea}
      ></textarea>
      <div className={styles.finalAmount}>
        <img src={shoppingbag} alt="Final Amount" className={styles.finalAmountBtnImage} />
        <p>Total: Rs. <span id="finalAmountConfirm">{finalAmount.toFixed(2)}</span></p>
      </div>
      <div className={styles.confirmBtnContainer}>
        <button className={styles.confirmOrderBtn} onClick={handleConfirmOrder}>
          <img src={confirm} alt="Confirm Icon" className={styles.confirmOrderBtnImage} />
          Confirm Order
        </button>
      </div>
      <button className={styles.backToCartBtn} onClick={onBackToCart}>
        <img src={back} alt="Back Icon" className={styles.backToCartBtnImage} />
        Cart
      </button>
    </div>
  );
};

export default OrderConfirmationView;
