import React, { useState, useEffect } from "react";
import BackgroundWrapper from "../../Components/Customer/BackgroundWrapper/BackgroundWrapper";
import { getCustomerOrders } from "../../API/OrderAPI";
import { getCustomerAccountDetails, updateCustomerWeb, updateCustomerAddress, CreateCustomerAddress } from "../../API/CustomerAPI";
import OrderCard from "../../Components/Customer/OrderCard/OrderCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDoorClosed, faDoorOpen, faEdit, faPaperclip, faPhone, faPhoneAlt, faPhoneSquare, faPhoneVolume, faVoicemail } from "@fortawesome/free-solid-svg-icons";
import CustomerModal from "./CustomerModal"; 
import styles from './Customer.module.css';
import { faLetterboxd, faSquareLetterboxd } from "@fortawesome/free-brands-svg-icons";
import { useNavigate } from "react-router-dom";
import { CreateReviews } from "../../API/ReviewAPI";

function Customer() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [customerDetails, setCustomerDetails] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false); 
  const [currentEdit, setCurrentEdit] = useState(null); 
  const [formData, setFormData] = useState({}); 

  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
    window.location.reload();
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const customerId = localStorage.getItem('customerId');
        const fetchedOrders = await getCustomerOrders(customerId);
        setOrders(fetchedOrders);
      } catch (err) {
        setError(err.message || 'Failed to fetch orders');
      } finally {
        setLoading(false);
      }
    };

    const fetchCustomerDetails = async () => {
      try {
        const customerId = localStorage.getItem('customerId');
        const customer = await getCustomerAccountDetails(customerId);
        setCustomerDetails(customer);
      } catch (err) {
        setError(err.message || 'Failed to fetch customer details');
      }
    };

    fetchOrders();
    fetchCustomerDetails();
  }, []);

  const handleEditClick = (type, data = {}) => {
    setCurrentEdit(type); 
    setFormData(data); 
    setIsModalOpen(true); // Open 
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault(); // Prevent the form from refreshing the page
    console.log("Submitting formData:", formData);
    try {
      const customerId = localStorage.getItem('customerId');
      
      if (currentEdit === "general") {
        // Update customer details
        await updateCustomerWeb(customerId, formData);
      } else if (currentEdit === "address") {
        // Update existing customer address
        await updateCustomerAddress(formData.id, { ...formData });
      } else if (currentEdit === "newAddress") {
        // Add new address
        await CreateCustomerAddress({ customerId, ...formData });
      }

      setIsModalOpen(false);
      // Refresh customer details after updating/adding
      const customer = await getCustomerAccountDetails(customerId);
      setCustomerDetails(customer);
    } catch (err) {
      console.error("Error updating:", err);
    }
  };

  return (
    <BackgroundWrapper>
      <div className={styles.customerDetails}>
        {customerDetails ? (
          <>
            <div className={styles.customerGeneral}>
              <h2>{customerDetails.name} <FontAwesomeIcon icon={faEdit} onClick={() => handleEditClick("general", customerDetails)} className={styles.nameicon}/></h2> 
              <p><FontAwesomeIcon icon={faPhone}/> : {customerDetails.phonenumber}</p>
              <p><FontAwesomeIcon icon={faLetterboxd}/> : {customerDetails.email}</p>
            </div>
            {customerDetails.addresses && customerDetails.addresses.length > 0 ? (
              <div className={styles.addressesContainer}>
                <h4>Your Addresses | <button onClick={() => handleEditClick("newAddress")}>Add New</button></h4>
                <ul>
                  {customerDetails.addresses.map((address, index) => (
                    <li key={index}>
                      <div className={styles.customerAddressbar}>
                        <span>{address.addressName} - {address.no}, {address.street}, {address.city}</span>  
                        <FontAwesomeIcon icon={faEdit} onClick={() => handleEditClick("address", address)} className={styles.editColor}/>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p>No addresses found.</p>
            )}
          </>
        ) : (
          <p>Loading customer details...</p>
        )}
        <div className={styles.LogoutContainer}>
          <button className={styles.Logout} onClick={handleLogout}> <FontAwesomeIcon icon={faDoorOpen}/> Logout</button>
        </div>
      </div>

      {loading && <p>Loading orders...</p>}
      {error && <p>Error: {error}</p>}

      <div className={styles.ordersContainer}>
        {orders.length > 0 ? (
          orders
            .slice()  
            .reverse()  
            .map(order => (
              <OrderCard key={order.OrderIdentifier} order={order} />
            ))
        ) : (
          !loading && <p>No orders found.</p>
        )}
      </div>

      {isModalOpen && (
        <CustomerModal onClose={() => setIsModalOpen(false)}>
          <div className={styles.modalContent}>
            <h3>{currentEdit === "general" ? "Edit Customer Details" : currentEdit === "newAddress" ? "Add New Address" : "Edit Address"}</h3>
            <form onSubmit={handleFormSubmit}>
              {currentEdit === "general" ? (
                <>
                  <label>Name: 
                    <input 
                      type="text" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleFormChange} 
                      className={styles.authInput}
                      required 
                    />
                  </label>
                  <label>Phone: 
                    <input 
                      type="text" 
                      name="phonenumber" 
                      value={formData.phonenumber} 
                      onChange={handleFormChange} 
                      className={styles.authInput} 
                      required
                    />
                  </label>
                  <label>Email: 
                    <input 
                      type="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleFormChange} 
                      className={styles.authInput} 
                      required
                    />
                  </label>
                </>
              ) : (
                <>
                  <label>Address Name: 
                    <input 
                      type="text" 
                      name="addressName" 
                      value={formData.addressName || ""} 
                      onChange={handleFormChange} 
                      className={styles.authInput} 
                      required
                    />
                  </label>
                  <label>No: 
                    <input 
                      type="text" 
                      name="no" 
                      value={formData.no || ""} 
                      onChange={handleFormChange} 
                      className={styles.authInput} 
                      required
                    />
                  </label>
                  <label>Street: 
                    <input 
                      type="text" 
                      name="street" 
                      value={formData.street || ""} 
                      onChange={handleFormChange} 
                      className={styles.authInput} 
                      required
                    />
                  </label>
                  <label>City: 
                    <input 
                      type="text" 
                      name="city" 
                      value={formData.city || ""} 
                      onChange={handleFormChange} 
                      className={styles.authInput} 
                      required
                    />
                  </label>
                </>
              )}
              <button type="submit" className={styles.blueButton}>Save Changes</button> {/* Apply blueButton style */}
            </form>
          </div>
        </CustomerModal>
      )}
    </BackgroundWrapper>
  );
}

export default Customer;

