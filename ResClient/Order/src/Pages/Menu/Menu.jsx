import React, { useState, useEffect, useRef } from "react";
import FullscreenImage from "../../Components/Menu/FullscreenImage/FullscreenImage";
import SearchBar from "../../Components/Menu/SearchBar/SearchBar";
import BodyWrapper from "../../Components/Menu/BodyWrapper/BodyWrapper";
import FoodCard from "../../Components/Menu/FoodCard/FoodCard";
import { fetchCategoriesWithDetails } from "../../API/CategoryAPI";
import styles from './Menu.module.css';
import { useCart } from "../../Components/MainLayout/Cart/CartContext";

function Menu() {
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");  // State for selected category
  const subcategoryRefs = useRef({});
  const { updateCart } = useCart();

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategoriesWithDetails();
        setCategories(data);
      } catch (error) {
        console.error("Error loading categories and food items:", error);
      }
    };

    loadCategories();
  }, []);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value.toLowerCase());
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);  // Set the selected category
  };

  const handleSubcategoryScroll = (subcategoryId) => {
    const subcategoryElement = subcategoryRefs.current[subcategoryId];
    if (subcategoryElement) {
      const elementRect = subcategoryElement.getBoundingClientRect();
      const offset = elementRect.top + window.pageYOffset - (window.innerHeight / 2) + (elementRect.height / 2);
      window.scrollTo({
        top: offset,
        behavior: "smooth"
      });
    }
  };

  const handleAddToCart = (foodId, foodName, price, quantity) => {
    const customerId = localStorage.getItem('customerId'); 
    if (!customerId) {
      alert('Please log in to add items to the cart.');
      return;  
    }

    updateCart(foodId, foodName, price, quantity);
  };

  // Filter categories based on search query and selected category
  const filteredCategories = categories
    .map(category => {
      const filteredSubcategories = category.subCategories
        .map(subcategory => {
          const filteredFoodItems = subcategory.foodItems.filter(food =>
            food.name.toLowerCase().includes(searchQuery)
          );
          return { ...subcategory, foodItems: filteredFoodItems };
        })
        .filter(subcategory => subcategory.foodItems.length > 0);

      return { ...category, subCategories: filteredSubcategories };
    })
    .filter(category => category.subCategories.length > 0 && 
      (selectedCategory === "All" || category.id.toString() === selectedCategory)
    );

  return (
    <BodyWrapper>
      <FullscreenImage />
      <SearchBar
        onSearchChange={handleSearchChange}
        onCategoryChange={handleCategoryChange}  // Pass the handler
        categories={categories}
      />
      <div className={styles.foodList}>
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category) => (
            <div key={category.id} className={styles.categorySection}>
              <h2 className={styles.categoryTitle}>{category.name}</h2>
              <div className={styles.subcategoryFilter}>
                {category.subCategories.map((subcategory) => (
                  subcategory.foodItems.length > 0 && (
                    <button
                      key={subcategory.id}
                      className={styles.subcategoryButton}
                      onClick={() => handleSubcategoryScroll(subcategory.id)}
                    >
                      {subcategory.name}
                    </button>
                  )
                ))}
              </div>
              {category.subCategories.map((subcategory) => (
                subcategory.foodItems.length > 0 && (
                  <div
                    key={subcategory.id}
                    ref={(el) => (subcategoryRefs.current[subcategory.id] = el)}
                    className={styles.subcategorySection}
                  >
                    <h3 className={styles.subcategoryTitle}>{subcategory.name}</h3>
                    <div className={styles.foodItemsContainer}>
                      {subcategory.foodItems.map((food) => (
                        <FoodCard
                          key={food.id}
                          id={food.id}
                          foodName={food.name}
                          description={food.description}
                          price={food.price}
                          imageURL={food.imageURL}
                          onAddToCart={(id, foodName, price, quantity) => handleAddToCart(food.id, food.name, food.price, quantity)}
                        />
                      ))}
                    </div>
                  </div>
                )
              ))}
            </div>
          ))
        ) : (
          <p>No food items found</p>
        )}
      </div>
    </BodyWrapper>
  );
}


export default Menu;
