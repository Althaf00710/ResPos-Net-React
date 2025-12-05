import React, { useState, useEffect } from 'react';
import UserModal from '../../Components/Users/UserModal/UserModal';
import AddUserModal from '../../Components/Users/AddUserModal/AddUserModal';
import EditUserModal from '../../Components/Users/EditUserModal/EditUserModal';
import { fetchRoles } from '../../Api/RolesApi';
import { fetchAllUsers, fetchUserDetails, createUser, updateUser, removeUser } from '../../Api/UserApi';
import Dropdown from '../../Components/Common/Dropdown/Dropdown';
import AddButton from '../../Components/Common/AddButton/AddButton';  
import EditButton from '../../Components/Common/EditButton/EditButton';  
import DeleteButton from '../../Components/Common/DeleteButton/DeleteButton';  
import DeleteConfirmation from '../../Components/Common/DeleteConfirmation/DeleteConfirmation';
import styles from './Users.module.css';  

const Users = () => {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [filter, setFilter] = useState({ role: '', status: '' });
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);  // State to control UserModal

  useEffect(() => {
    loadUsers();
    loadRoles();
  }, []);

  const loadRoles = async () => {
    const rolesData = await fetchRoles();
    setRoles(rolesData);
  };

  const loadUsers = async () => {
    const usersData = await fetchAllUsers();
    setUsers(usersData);
  };

  const handleRoleChange = (e) => {
    setFilter({ ...filter, role: e.target.value });
  };

  const handleStatusChange = (e) => {
    setFilter({ ...filter, status: e.target.value });
  };

  const handleUserClick = async (userId) => {
    const userDetails = await fetchUserDetails(userId);
    setSelectedUser(userDetails);
    setIsViewModalOpen(true);  // Open the UserModal
  };

  const handleAddUser = () => {
    setIsAddModalOpen(true);
  };

  const handleEditUser = async (userId) => {
    const userDetails = await fetchUserDetails(userId); 
    setSelectedUser(userDetails); 
    setIsEditModalOpen(true); 
  };

  const handleDeleteUser = async () => {
    if (selectedUser) {
      console.log('Selected User ID:', selectedUser.id);
      const confirmDelete = DeleteConfirmation({
        title: "Delete User?",
        text: "This action will permanently delete the user.",
        confirmAction: async () => {
          await removeUser(selectedUser.id);
          setSelectedUser(null);
          loadUsers();
        },
        itemType: "User",
      })();
    }
  };

  const handleSaveNewUser = async (newUser) => {
    await createUser(newUser);
    setIsAddModalOpen(false);
    loadUsers();
  };

  const handleSaveUpdatedUser = async (userId, updatedUser) => {
    await updateUser(userId, updatedUser);
    setIsEditModalOpen(false);
    loadUsers();
  };

  const filteredUsers = users.filter(user => {
    return (
      (filter.role === '' || user.roleId === parseInt(filter.role)) &&
      (filter.status === '' || (filter.status === '1' ? user.activeNow : !user.activeNow))
    );
  });

  return (
    <div className={styles.usersPage__container}>
      <header className={styles.usersPage__header}>
        <h1>Users</h1>
      </header>
      <section>
        <div className={styles.usersPage__filter}>
          <AddButton onClick={handleAddUser} />
          <Dropdown 
            label="Filter by Role" 
            options={roles} 
            value={filter.role} 
            onChange={handleRoleChange} 
            className={styles.usersPage__filterSelect}
          />
          <Dropdown
            label="Filter by Status"
            options={[
              { id: '', name: 'All' },
              { id: '1', name: 'Active' },
              { id: '0', name: 'Inactive' },
            ]}
            value={filter.status}
            onChange={handleStatusChange}
            className={styles.usersPage__filterSelect}
          />
        </div>
        <table className={styles.usersPage__table}>
          <thead>
            <tr>
              <th className={styles.usersPage__tableTh}>#</th>
              <th className={styles.usersPage__tableTh}>Name</th>
              <th className={styles.usersPage__tableTh}>Username</th>
              <th className={styles.usersPage__tableTh}>E-Mail</th>
              <th className={styles.usersPage__tableTh}>Phone Number</th>
              <th className={styles.usersPage__tableTh}>Role</th>
              <th className={styles.usersPage__tableTh}>Status</th>
              <th className={styles.usersPage__tableTh}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, index) => (
              <tr key={user.id} className={styles.usersPage__tableTr}>
                <td className={styles.usersPage__tableTd}>{user.id}</td>
                <td className={styles.usersPage__tableTd}>{user.name}</td>
                <td className={styles.usersPage__tableTd}>{user.username}</td>
                <td className={styles.usersPage__tableTd}>{user.email}</td>
                <td className={styles.usersPage__tableTd}>{user.phone}</td>
                <td className={styles.usersPage__tableTd}>{user.roleName}</td>
                <td className={styles.usersPage__tableTd}>{user.activeNow ? 'Active' : 'Inactive'}</td>
                <td className={styles.usersPage__tableTd}>
                  <button 
                    onClick={() => handleUserClick(user.id)} 
                    className={styles.usersPage__viewButton}
                  >
                    View
                  </button>
                  <EditButton onClick={() => handleEditUser(user.id)} />
                  <DeleteButton onClick={handleDeleteUser} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {isViewModalOpen && selectedUser && (
        <UserModal 
          isOpen={isViewModalOpen} 
          user={selectedUser} 
          onClose={() => setIsViewModalOpen(false)} 
          roles={roles} 
        />
      )}

      {isAddModalOpen && (
        <AddUserModal 
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)} 
          onSave={handleSaveNewUser}
          roles={roles}
        />
      )}

      {isEditModalOpen && selectedUser && (
        <EditUserModal 
          isOpen={isEditModalOpen}
          user={selectedUser}
          onClose={() => setIsEditModalOpen(false)} 
          onSave={handleSaveUpdatedUser}
          roles={roles}
        />
      )}
    </div>
  );
};

export default Users;
