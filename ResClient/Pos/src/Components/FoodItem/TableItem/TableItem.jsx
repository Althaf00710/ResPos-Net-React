import React, { useEffect, useState } from 'react';
import EditButton from '../../Common/EditButton/EditButton';
import DeleteButton from '../../Common/DeleteButton/DeleteButton';
import ToggleButton from '../../Common/ToggleButton/ToggleButton';
import DeleteConfirmation from '../../Common/DeleteConfirmation/DeleteConfirmation'; 
import styles from './TableItem.module.css';  
import { getImage } from '../../../Api/FoodItemsApi'; 

const TableItems = ({ foods, subcategories, onEdit, onDelete, onToggle }) => {
  const [images, setImages] = useState({});  

  useEffect(() => {
    // Fetch images for each food item
    const fetchImages = async () => {
      const imagePromises = foods.map(async (food) => {
        try {
          const imageUrl = await getImage(food.imageURL);
          return { [food.id]: imageUrl };
        } catch {
          return { [food.id]: 'https://www.svgrepo.com/show/508699/landscape-placeholder.svg' }; 
        }
      });

      const imageResults = await Promise.all(imagePromises);
      const imageMap = Object.assign({}, ...imageResults);  
      setImages(imageMap);
    };

    fetchImages();
  }, [foods]);

  return (
    <tbody>
      {foods.map(food => (
        <tr key={food.id}>
          <td>
            <img 
              src={images[food.id] || 'https://www.svgrepo.com/show/508699/landscape-placeholder.svg'} 
              alt={food.name} 
              className={styles.tableItemImg} 
            />
          </td>
          <td>{food.name}</td>
          <td>{food.description}</td>
          <td>{subcategories.find(subcat => subcat.id === food.subcategoryId)?.name || 'Unknown Subcategory'}</td>
          <td>{(food.price).toFixed(2)}</td>
          <td>{food.quantity}</td>
          <td>
            <ToggleButton checked={food.status} onChange={() => onToggle(food.id)} />
          </td>
          <td className={styles.actionButtons}>
            <EditButton onClick={() => onEdit(food)} />
            <DeleteButton onClick={DeleteConfirmation({
              title: "Delete Food Item",
              text: `Are you sure you want to delete ${food.name}?`,
              confirmAction: () => onDelete(food.id),
              itemType: "Food item"
            })} />
          </td>
        </tr>
      ))}
    </tbody>
  );
};

export default TableItems;
