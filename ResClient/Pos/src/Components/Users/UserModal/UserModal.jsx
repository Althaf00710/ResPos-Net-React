import React from 'react';
import dayjs from 'dayjs';
import styles from './UserModal.module.css';

const UserModal = ({ isOpen, onClose, user, roles }) => {
  if (!isOpen || !user) return null;

  const formattedJoinedOn = user.joinedOn ? dayjs(user.joinedOn).format('MMMM D, YYYY') : 'Invalid Date';
  const formattedLastLogin = user.lastLogin ? dayjs(user.lastLogin).format('MMMM D, YYYY') : 'Never';

  return (
    <div className={styles.modal}>
      <div className={styles.modalContent}>
        <span className={styles.close} onClick={onClose}>&times;</span>
        <h2>User Details</h2>
        <table className={styles.userDetailsTable}>
          <tbody>
            <tr>
              <td><strong>ID:</strong></td>
              <td>{user.id}</td>
            </tr>
            <tr>
              <td><strong>Name:</strong></td>
              <td>{user.name}</td>
            </tr>
            <tr>
              <td><strong>Username:</strong></td>
              <td>{user.username}</td>
            </tr>
            <tr>
              <td><strong>Email:</strong></td>
              <td>{user.email}</td>
            </tr>
            <tr>
              <td><strong>Phone Number:</strong></td>
              <td>{user.phone}</td>
            </tr>
            <tr>
              <td><strong>Joined On:</strong></td>
              <td>{formattedJoinedOn}</td>
            </tr>
            <tr>
              <td><strong>Last Login:</strong></td>
              <td>{formattedLastLogin}</td>
            </tr>
            <tr>
              <td><strong>Status:</strong></td>
              <td>{user.activeNow ? 'Active' : 'Inactive'}</td>
            </tr>
            <tr>
              <td><strong>Role:</strong></td>
              <td>{roles.find(role => role.id === user.roleId)?.name}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserModal;
