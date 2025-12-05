import React, { useState, useEffect, useRef } from 'react';
import SearchBar from '../../Components/Sales/SearchBar/SearchBar';
import FoodCard from '../../Components/Sales/FoodCard/FoodCard';
import CartView from '../../Components/Sales/CartView/CartView';
import { fetchCategoriesWithDetails } from '../../Api/CategoryApi';
import { createOrder } from '../../Api/OrderApi';
import styles from './Sales.module.css';
import SweetAlert from '../../Components/Common/SweetAlert/SweetAlert';
import { fetchCharges } from '../../Api/AboutApi';

const Sales = () => {
  const [categories, setCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [filteredFoods, setFilteredFoods] = useState([]);
  const [cartItems, setCartItems] = useState(() => JSON.parse(localStorage.getItem('cartItems')) || []);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Lifted state variables
  const [orderType, setOrderType] = useState('DineIn');
  const [cash, setCash] = useState(0);
  const [card, setCard] = useState(0);
  const [deposit, setDeposit] = useState(0);
  const [serviceChargeRate, setServiceChargeRate] = useState(0); 
  const [deliveryCharge, setDeliveryCharge] = useState(0);
  const [notice, setNotice] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [selectedAddress, setSelectedAddress] = useState(null);

  const subcategoryRefs = useRef({});

  useEffect(() => {
    const loadCategoriesAndFoods = async () => {
      try {
        const categoriesData = await fetchCategoriesWithDetails();
        const nonEmptyCategories = categoriesData.filter(category =>
          category.subCategories.some(subcategory => subcategory.foodItems.length > 0)
        );
        setCategories(nonEmptyCategories);
        setFilteredCategories(nonEmptyCategories);
        setFilteredFoods(nonEmptyCategories.flatMap(category =>
          category.subCategories.flatMap(subcategory => subcategory.foodItems)
        ));
      } catch (error) {
        SweetAlert({title:"Error" ,text:"Please Check Your Internet Connection", icon:"error"});
      }
    };

    loadCategoriesAndFoods();
  }, []);

  useEffect(() => {
    const loadCharges = async () => {
      try {
        const charges = await fetchCharges(); // fetching charges from API
        setServiceChargeRate(charges.serviceCharge); // set service charge
        setDeliveryCharge(charges.deliveryCharge); // set delivery charge
      } catch (error) {
        console.error('Error fetching charges:', error);
        SweetAlert({ title: "Error", text: "Could not load charges", icon: "error" });
      }
    };

    loadCharges(); // call the function to load charges
  }, []);

  useEffect(() => {
    filterFoods();
  }, [searchQuery, selectedCategory, categories]);

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  const filterFoods = () => {
    let filtered = categories;

    if (selectedCategory !== 'All') {
      filtered = categories.filter(category =>
        category.subCategories.some(subcategory => subcategory.foodItems.length > 0) &&
        category.id === parseInt(selectedCategory)
      );
    }

    if (searchQuery) {
      const searchFiltered = filtered.map(category => ({
        ...category,
        subCategories: category.subCategories.map(subcategory => ({
          ...subcategory,
          foodItems: subcategory.foodItems.filter(food =>
            food.name.toLowerCase().includes(searchQuery.toLowerCase())
          )
        })).filter(subcategory => subcategory.foodItems.length > 0)
      })).filter(category => category.subCategories.length > 0);

      setFilteredFoods(searchFiltered.flatMap(category =>
        category.subCategories.flatMap(subcategory => subcategory.foodItems)
      ));
      setFilteredCategories(searchFiltered);
    } else {
      const nonEmptyFiltered = filtered.map(category => ({
        ...category,
        subCategories: category.subCategories.filter(subcategory => subcategory.foodItems.length > 0)
      })).filter(category => category.subCategories.length > 0);

      setFilteredFoods(nonEmptyFiltered.flatMap(category =>
        category.subCategories.flatMap(subcategory => subcategory.foodItems)
      ));
      setFilteredCategories(nonEmptyFiltered);
    }
  };

  const handleAddToCart = (id, foodName, price) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevItems, { id, name: foodName, price, quantity: 1 }];
      }
    });
  };

  const handleUpdateCart = (id, quantity) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const handleSubcategoryScroll = (subcategoryId) => {
    subcategoryRefs.current[subcategoryId]?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };
  
  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };
  

  const handleCancel = () => {
    setCartItems([]);
    localStorage.removeItem('cartItems');

    // Reset payment and other details
    setCash(0);
    setCard(0);
    setDeposit(0);
    setNotice('');
    setSelectedCustomer(null);
    setOrderType('DineIn');
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const serviceCharge = subTotal * serviceChargeRate / 100;
  const deliveryFee = subTotal * deliveryCharge / 100;
  const finalAmount = subTotal + 
                    (orderType === 'DineIn' ? 0 : orderType === 'Delivery' ? deliveryFee : 0) + 
                    (orderType === 'DineIn' ? serviceCharge : 0);


  // Initialize payment amounts if they are zero
  useEffect(() => {
    if (subTotal > 0) {
      setCash(finalAmount);
      setCard(0);
      setDeposit(0);
    }
  }, [finalAmount]);

  const checkout = async () => {
    try {
      if (cartItems.length === 0) {
        SweetAlert({title:"No Food is Selected" ,text:"Add a Food to Save", icon:"question"});
        return;
      }

      if (totalPaid < finalAmount) {
        SweetAlert({title:"Please adjust payment" ,text:"Total paid amount is less than the final amount.", icon:"error"});
        return;
      }

      const orderData = {
        customerId: selectedCustomer?.id || 1, // Default customer ID if none selected
        customerAddressId: 0,
        cash,
        card,
        deposit,
        status: 'Confirmed',
        notice,
        orderType: orderType === 'Delivery' ? 0 : orderType === 'TakeAway' ? 1 : 2, // Enum mapping
        orderMethod: 0, 
        subTotal,
        serviceCharge: orderType === 'DineIn' ? (serviceChargeRate/100) : 0,
        deliveryFee: orderType === 'Delivery' ? deliveryCharge : 0,
        orderItems: cartItems.map(item => ({
          foodItemId: item.id,
          quantity: item.quantity,
          price: item.price
        }))
      };

      const response = await createOrder(orderData);
      console.log('Order created successfully:', response);

      SweetAlert({title:"Confirmed" ,text:"Food Order is Added Successfully !", icon:"success"});

      handleCancel(); // Clear the cart and reset details after successful checkout
    } catch (error) {
      console.error('Error during checkout:', error);
      SweetAlert({title:"Please try again." ,text:"An error occurred during checkout", icon:"error"});
    }
  };

  const totalPaid = cash + card + deposit;

  return (
    <div className={styles.salesContainer}>
      <div className={styles.leftContainer}>
        <SearchBar 
          onSearchChange={handleSearchChange} 
          onCategoryChange={handleCategoryChange} 
          categories={categories} 
        />
        <div className={styles.foodListContainer}>
          {searchQuery ? (
            <div className={styles.foodList}>
              {filteredFoods.map(food => (
                <FoodCard
                  key={food.id}
                  id={food.id}
                  foodName={food.name}
                  price={food.price}
                  stock={food.quantity}
                  imageURL={food.imageURL}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          ) : (
            filteredCategories.map(category => (
              <div key={category.id} className={styles.categorySection}>
                <h2 className={styles.categoryTitle}>{category.name}</h2>
                <div className={styles.subcategoryFilter}>
                  {category.subCategories.map(subcategory => (
                    <button
                      key={subcategory.id}
                      className={styles.subcategoryButton}
                      onClick={() => handleSubcategoryScroll(subcategory.id)}
                    >
                      {subcategory.name}
                    </button>
                  ))}
                </div>
                {category.subCategories.map(subcategory => (
                  <div
                    key={subcategory.id}
                    className={styles.subcategorySection}
                    ref={el => (subcategoryRefs.current[subcategory.id] = el)}
                  >
                    <h3 className={styles.subcategoryTitle}>{subcategory.name}</h3>
                    <div className={styles.foodList}>
                      {subcategory.foodItems.map(food => (
                        <FoodCard
                          key={food.id}
                          id={food.id}
                          foodName={food.name}
                          price={food.price}
                          stock={food.quantity}
                          imageURL={food.imageURL}
                          onAddToCart={handleAddToCart}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))
          )}
        </div>
      </div>
      <div className={styles.cartContainer}>
        <CartView
          cartItems={cartItems}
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
          onUpdateCart={handleUpdateCart}
          onRemoveItem={handleRemoveItem}
          onCheckout={checkout}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
};

export default Sales;
