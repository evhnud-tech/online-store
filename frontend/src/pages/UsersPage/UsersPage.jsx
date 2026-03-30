import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, getCurrentUser, isAuthenticated } from '../../api';
import './UsersPage.scss';

export default function UsersPage() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    email: '', first_name: '', last_name: '', role: 'user', password: ''
  });
  
  const currentUser = getCurrentUser();
  
  useEffect(() => {
    if (!isAuthenticated() || currentUser?.role !== 'admin') {
      navigate('/products');
      return;
    }
    loadUsers();
  }, [navigate, currentUser]);
  
  const loadUsers = async () => {
    try {
      const data = await api.getUsers();
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  const handleBlock = async (id) => {
    if (!window.confirm('Block this user?')) return;
    try {
      await api.deleteUser(id);
      setUsers(users.map(u => u.id === id ? { ...u, isActive: false } : u));
    } catch (err) {
      alert('Block failed');
    }
  };
  
  const openEditModal = (user) => {
    setEditingUser(user);
    setFormData({
      email: user.email,
      first_name: user.first_name,
      last_name: user.last_name,
      role: user.role,
      password: ''
    });
  };
  
  const handleUpdate = async (e) => {
    e.preventDefault();
    const updateData = {
      email: formData.email,
      first_name: formData.first_name,
      last_name: formData.last_name,
      role: formData.role
    };
    if (formData.password) {
      updateData.password = formData.password;
    }
    
    try {
      const updated = await api.updateUser(editingUser.id, updateData);
      setUsers(users.map(u => u.id === updated.id ? updated : u));
      setEditingUser(null);
    } catch (err) {
      alert('Update failed');
    }
  };
  
  const handleLogout = async () => {
    await api.logout();
    navigate('/login');
  };
  
  if (loading) {
    return <div className="users-loading">Loading...</div>;
  }
  
  return (
    <div className="users-page">
      <header className="users-header">
        <div className="users-header-inner">
          <div className="users-brand">Online Cats - Admin Panel</div>
          <div className="users-header-right">
            <span>{currentUser?.first_name} {currentUser?.last_name} (Admin)</span>
            <button onClick={() => navigate('/products')}>Products</button>
            <button onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </header>
      
      <main className="users-main">
        <div className="users-container">
          <h1 className="users-title">User Management</h1>
          
          <div className="users-list">
            {users.map(user => (
              <div key={user.id} className="user-card">
                <div className="user-info">
                  <h3>{user.first_name} {user.last_name}</h3>
                  <p className="user-email">{user.email}</p>
                  <p className="user-details">
                    Role: <span className="user-role">{user.role}</span> | 
                    Status: <span className={user.isActive ? 'user-active' : 'user-blocked'}>
                      {user.isActive ? 'Active' : 'Blocked'}
                    </span>
                  </p>
                </div>
                <div className="user-actions">
                  <button className="user-edit-btn" onClick={() => openEditModal(user)}>
                    Edit
                  </button>
                  {user.isActive && user.id !== currentUser?.id && (
                    <button className="user-block-btn" onClick={() => handleBlock(user.id)}>
                      Block
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      
      {editingUser && (
        <div className="users-modal-backdrop" onClick={() => setEditingUser(null)}>
          <div className="users-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Edit User</h2>
            <form onSubmit={handleUpdate}>
              <input 
                type="email" 
                placeholder="Email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required 
              />
              <input 
                type="text" 
                placeholder="First Name" 
                value={formData.first_name}
                onChange={(e) => setFormData({...formData, first_name: e.target.value})}
                required 
              />
              <input 
                type="text" 
                placeholder="Last Name" 
                value={formData.last_name}
                onChange={(e) => setFormData({...formData, last_name: e.target.value})}
                required 
              />
              <select 
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
              >
                <option value="user">User</option>
                <option value="seller">Seller</option>
                <option value="admin">Admin</option>
              </select>
              <input 
                type="password" 
                placeholder="New Password (optional)" 
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
              <div className="users-modal-actions">
                <button type="button" onClick={() => setEditingUser(null)}>Cancel</button>
                <button type="submit">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}