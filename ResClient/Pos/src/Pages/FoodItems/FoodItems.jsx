import React, { useState, useEffect } from 'react';
import FoodModal from '../../Components/FoodItem/FoodModal/FoodModal';
import Search from '../../Components/Common/Search/Search';
import TableDesign from '../../Components/Common/TableDesign/TableDesign';
import TableItems from '../../Components/FoodItem/TableItem/TableItem';
import Dropdown from '../../Components/Common/Dropdown/Dropdown';
import AddButton from '../../Components/Common/AddButton/AddButton';
import { fetchFoodItems, toggleStatus, deleteFoodItem, createFoodItem , updateFoodItem } from '../../Api/FoodItemsApi';
import { fetchCategories } from '../../Api/CategoryApi';
import style from './FoodItems.module.css'

const FoodItems = () => {
  const [foods, setFoods] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [filteredSubcategories, setFilteredSubcategories] = useState([]);
  const [filter, setFilter] = useState({ category: '', subcategory: '', search: '' });
  const [modalOpen, setModalOpen] = useState(false);
  const [foodForm, setFoodForm] = useState({ foodId: '', name: '', description: '', categoryId: '', foodSubCategoriesId: '', price: '', image: null });

  useEffect(() => {
    loadFilters();
    loadFoods();
  }, []);

  const loadFilters = async () => {
    const categoriesData = await fetchCategories();
    setCategories(categoriesData);
    setSubcategories(categoriesData.flatMap(cat => cat.subCategories));
  };

  const loadFoods = async () => {
    setFoods(await fetchFoodItems());
  };

  const handleInputChange = (e) => {
    setFilter({ ...filter, [e.target.name]: e.target.value });
  };

  const handleCategoryChange = (e) => {
    const categoryId = parseInt(e.target.value);
    const selectedCategory = categories.find(cat => cat.id === categoryId);

    if (selectedCategory) {
      setFilteredSubcategories(selectedCategory.subCategories);
    } else {
      setFilteredSubcategories(subcategories); // Show all subcategories if no category is selected
    }

    setFoodForm({ ...foodForm, categoryId: e.target.value, foodSubCategoriesId: '' });
  };

  const handleSubcategoryChange = (e) => {
    const subcategoryId = parseInt(e.target.value);
    const selectedSubcategory = subcategories.find(subcat => subcat.id === subcategoryId);
  
    if (selectedSubcategory) {
      setFoodForm({ ...foodForm, foodSubCategoriesId: e.target.value });
    } else {
      setFoodForm({ ...foodForm, foodSubCategoriesId: '' }); // Clear the subcategory if not found
    }
  };
  

  const handleFormChange = (e) => {
    setFoodForm({ ...foodForm, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFoodForm({ ...foodForm, image: e.target.files[0] });
  };

  const openModal = (food) => {
    if (food) {
      // Set form for edit mode
      setFoodForm({
        foodId: food.id,
        name: food.name,
        description: food.description,
        categoryId: food.categoryId,
        foodSubCategoriesId: food.subcategoryId,
        price: food.price,
        quantity: food.quantity,
        image: null, // Keep image null unless changed
      });
      const selectedCategory = categories.find(cat => cat.id === parseInt(food.categoryId));
      setFilteredSubcategories(selectedCategory ? selectedCategory.subCategories : subcategories);
    } else {
      // Reset form for create mode
      setFoodForm({
        foodId: '',
        name: '',
        description: '',
        categoryId: '',
        foodSubCategoriesId: '',
        price: '',
        quantity: '',
        image: null,
      });
      setFilteredSubcategories(subcategories); // Show all subcategories for new item
    }
    setModalOpen(true);
  };
  

  const closeModal = () => {
    setModalOpen(false);
  };

  const saveFood = async (e) => {
    e.preventDefault();
    try {
      if (foodForm.foodId) {
        await updateFoodItem(foodForm.foodId, foodForm);  // Update the food item
      } else {
        await createFoodItem(foodForm);  // Create a new food item
      }
      loadFoods();  // Refresh the food list
      closeModal();  // Close the modal
    } catch (error) {
      console.error("Error saving food item:", error);
    }
  };
  

  const handleDelete = async (foodId) => {
    try {
      await deleteFoodItem(foodId);  // Delete the food item
      setFoods(prevFoods => prevFoods.filter(food => food.id !== foodId));  // Update state
    } catch (error) {
      console.error("Error deleting food item:", error);
    }
  };

  const handleToggle = async (foodId) => {
    // Optimistic update
    setFoods(prevFoods =>
      prevFoods.map(food =>
        food.id === foodId ? { ...food, status: !food.status } : food
      )
    );

    // Update the server
    await toggleStatus(foodId);
    loadFoods();  // Reload the food items to sync with the database
  };

  const filteredFoods = foods.filter(food => {
    const matchesCategory = filter.category === '' || food.categoryId === parseInt(filter.category);
    const matchesSubcategory = filter.subcategory === '' || food.foodSubCategoriesId === parseInt(filter.subcategory);
    const matchesSearch = food.name.toLowerCase().includes(filter.search.toLowerCase()) ||
                          food.description.toLowerCase().includes(filter.search.toLowerCase());
    return matchesCategory && matchesSubcategory && matchesSearch;
  });

  return (
    <div className={style.container}>
      <header>
        <h1>Food Items Management</h1>
      </header>
      <section>
        <div className={style.controls}>
          <div className={style['control-item']}>
            <Dropdown
              label="Category"
              options={categories.length ? [{ id: '', name: 'All' }, ...categories] : [{ id: '', name: 'All' }]}
              value={filter.category}
              onChange={handleCategoryChange}
            />
          </div>
          <div className={style['control-item']}>
            <Dropdown
              label="Subcategory"
              options={filteredSubcategories.length ? [{ id: '', name: 'All' }, ...filteredSubcategories] : [{ id: '', name: 'All' }]}
              value={filter.subcategory}
              onChange={handleSubcategoryChange}
            />
          </div>
          <div className={`${style['control-item']} ${style.search}`}>
            <Search 
              value={filter.search} 
              onChange={(e) => setFilter({ ...filter, search: e.target.value })} 
            />
          </div>
          <div className={`${style['control-item']} ${style['add-button']}`}>
            <AddButton onClick={() => openModal(null)} />
          </div>
        </div>
        <TableDesign>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Description</th>
              <th>Subcategory</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <TableItems
            foods={filteredFoods}
            subcategories={subcategories}  // Pass subcategories to TableItems
            onEdit={openModal}
            onDelete={handleDelete}  // Pass the delete handler
            onToggle={handleToggle} // Pass the toggle handler
          />
        </TableDesign>
      </section>
      <FoodModal
        isOpen={modalOpen}
        onClose={closeModal}
        onSubmit={saveFood}
        formValues={foodForm}
        onChange={handleFormChange}
        categories={categories}
        subcategories={filteredSubcategories}
        onCategoryChange={handleCategoryChange}
        onSubcategoryChange={handleSubcategoryChange}
        onFileChange={handleFileChange}
      />
    </div>
  );
};

export default FoodItems;
