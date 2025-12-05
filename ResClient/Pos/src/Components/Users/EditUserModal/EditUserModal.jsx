import React, { useState, useEffect } from 'react';
import styles from './EditUserModal.module.css';  

const EditUserModal = ({ isOpen, onClose, user, roles, onSave }) => {
  const [updatedUser, setUpdatedUser] = useState({ ...user });

  useEffect(() => {
    setUpdatedUser(user); // Update the state when the `user` prop changes
  }, [user]);

  const handleChange = (e) => {
    setUpdatedUser({ ...updatedUser, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!updatedUser.id) {
      console.error('User ID is undefined or missing');
      return;
    }
    await onSave(updatedUser.id, updatedUser);
    onClose();
  };

  if (!isOpen || !user) return null;

  return (
    <div className={styles.modal}>
      <div className={styles.modalContent}>
        <span className={styles.close} onClick={onClose}>&times;</span>
        <h2>Edit User</h2>
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            name="Name" 
            placeholder="Full Name" 
            value={updatedUser.name || ''} 
            onChange={handleChange} 
            required 
          />
          <input 
            type="text" 
            name="Username" 
            placeholder="Username" 
            value={updatedUser.username || ''} 
            onChange={handleChange} 
            required 
          />
          <input 
            type="email" 
            name="Email" 
            placeholder="Email" 
            value={updatedUser.email || ''} 
            onChange={handleChange} 
            required 
          />
          <input 
            type="text" 
            name="Phone" 
            placeholder="Phone Number" 
            value={updatedUser.phone || ''} 
            onChange={handleChange} 
            required 
          />
          <select 
            name="RoleId" 
            value={updatedUser.roleId || ''} 
            onChange={handleChange} 
            required
          >
            {roles.map(role => (
              <option key={role.id} value={role.id}>{role.name}</option>
            ))}
          </select>
          <button type="submit">Save Changes</button>
        </form>
      </div>
    </div>
  );
};

export default EditUserModal;
