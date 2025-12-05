import React, { useState } from 'react';
import styles from './AddUserModal.module.css';  // Import the CSS Module

const AddUserModal = ({ isOpen, onClose, onSave, roles }) => {
  const [newUser, setNewUser] = useState({
    Name: '',
    Username: '',
    Email: '',
    Phone: '',
    PasswordHash: '',
    ConfirmPassword: '',
    RoleId: ''
  });

  const handleChange = (e) => {
    setNewUser({ ...newUser, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newUser.PasswordHash !== newUser.ConfirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    const userToSave = {
      name: newUser.Name,
      username: newUser.Username,
      email: newUser.Email,
      phone: newUser.Phone,
      passwordHash: newUser.PasswordHash,
      roleId: parseInt(newUser.RoleId, 10),
      joinedOn: new Date().toISOString(),
      lastLogin: null,
      activeNow: false,
      isDeleted: false
    };

    await onSave(userToSave);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modal}>
      <div className={styles.modalContent}>
        <span className={styles.close} onClick={onClose}>&times;</span>
        <h2>Add New User</h2>
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            name="Name" 
            placeholder="Full Name" 
            value={newUser.Name} 
            onChange={handleChange} 
            required 
          />
          <input 
            type="text" 
            name="Username" 
            placeholder="Username" 
            value={newUser.Username} 
            onChange={handleChange} 
            required 
          />
          <input 
            type="email" 
            name="Email" 
            placeholder="Email" 
            value={newUser.Email} 
            onChange={handleChange} 
            required 
          />
          <input 
            type="text" 
            name="Phone" 
            placeholder="Phone Number" 
            value={newUser.Phone} 
            onChange={handleChange} 
            required 
          />
          <input 
            type="password" 
            name="PasswordHash" 
            placeholder="Password" 
            value={newUser.PasswordHash} 
            onChange={handleChange} 
            required 
          />
          <input 
            type="password" 
            name="ConfirmPassword" 
            placeholder="Confirm Password" 
            value={newUser.ConfirmPassword} 
            onChange={handleChange} 
            required 
          />
          <select 
            name="RoleId" 
            value={newUser.RoleId} 
            onChange={handleChange} 
            required
          >
            <option value="">Select Role</option>
            {roles.map(role => (
              <option key={role.id} value={role.id}>{role.name}</option>
            ))}
          </select>
          <button type="submit">Save</button>
        </form>
      </div>
    </div>
  );
};

export default AddUserModal;
