import React from 'react';
import CartItem from '../CartItem/CartItem';
import CartSummary from '../CartSummary/CartSummary';
import CheckoutButton from '../CheckoutButton/CheckoutButton';
import styles from './CartView.module.css';

const CartView = ({
  cartItems,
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
  onCheckout,
  onCancel,
  onUpdateCart,
  onRemoveItem
}) => {
  return (
    <div id="cartView" className={styles.cartView}>
      <center><h2 className={styles.heading}>Billing</h2></center>
      <div id="cartItems" className={styles.cartItems}>
        {cartItems.length > 0 ? (
          cartItems.map(item => (
            <CartItem
              key={item.id}
              item={item}
              onUpdateCart={onUpdateCart}
              onRemoveItem={onRemoveItem}
            />
          ))
        ) : (
          <div className={styles.emptyCartMessage}></div>
        )}
      </div>
      <CartSummary
        totalItems={totalItems}
        subTotal={subTotal}
        serviceCharge={serviceCharge}
        deliveryFee={deliveryFee}
        finalAmount={finalAmount}
        totalPaid={totalPaid}
        cash={cash}
        setCash={setCash}
        card={card}
        setCard={setCard}
        deposit={deposit}
        setDeposit={setDeposit}
        orderType={orderType}
        setOrderType={setOrderType}
        selectedCustomer={selectedCustomer}
        setSelectedCustomer={setSelectedCustomer}
        notice={notice}
        setNotice={setNotice}
      />
      <div className={styles.checkoutBtnContainer}>
        <CheckoutButton onCheckout={onCheckout} onCancel={onCancel} />
      </div>
    </div>
  );
};

export default CartView;
