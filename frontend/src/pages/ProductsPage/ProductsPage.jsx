import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, getCurrentUser, isAuthenticated } from '../../api';
import './ProductsPage.scss';

export default function ProductsPage() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '', category: '', description: '', price: '', stock: ''
  });
  
  const currentUser = getCurrentUser();
  const canEdit = currentUser?.role === 'seller' || currentUser?.role === 'admin';
  const canDelete = currentUser?.role === 'admin';
  
  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }
    loadProducts();
  }, [navigate]);
  
  const loadProducts = async () => {
    try {
      const data = await api.getProducts();
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await api.deleteProduct(id);
      setProducts(products.filter(p => p.id !== id));
    } catch (err) {
      alert('Delete failed');
    }
  };
  
  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        category: product.category || '',
        description: product.description || '',
        price: String(product.price),
        stock: String(product.stock)
      });
    } else {
      setEditingProduct(null);
      setFormData({ name: '', category: '', description: '', price: '', stock: '' });
    }
    setShowModal(true);
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    const productData = {
      name: formData.name,
      category: formData.category,
      description: formData.description,
      price: Number(formData.price),
      stock: Number(formData.stock)
    };
    
    try {
      if (editingProduct) {
        const updated = await api.updateProduct(editingProduct.id, productData);
        setProducts(products.map(p => p.id === updated.id ? updated : p));
      } else {
        const created = await api.createProduct(productData);
        setProducts([...products, created]);
      }
      setShowModal(false);
      setEditingProduct(null);
    } catch (err) {
      alert('Save failed');
    }
  };
  
  const handleLogout = async () => {
    await api.logout();
    navigate('/login');
  };
  
  if (loading) {
    return <div className="products-loading">Loading...</div>;
  }
  
  return (
    <div className="products-page">
      <header className="products-header">
        <div className="products-header-inner">
          <div className="products-brand">Online Cats</div>
          <div className="products-header-right">
            <span>{currentUser?.first_name} {currentUser?.last_name} ({currentUser?.role})</span>
            {currentUser?.role === 'admin' && (
              <button onClick={() => navigate('/users')}>Users</button>
            )}
            <button onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </header>
      
      <main className="products-main">
        <div className="products-container">
          <div className="products-toolbar">
            <h1>Products</h1>
            {canEdit && (
              <button className="products-add-button" onClick={() => openModal()}>
                + Add Product
              </button>
            )}
          </div>
          
          <div className="products-list">
            {products.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-category">{product.category}</p>
                  <p className="product-description">{product.description}</p>
                  <p className="product-price">Price: {product.price} RUB | Stock: {product.stock}</p>
                </div>
                <div className="product-actions">
                  {canEdit && (
                    <button className="product-edit-btn" onClick={() => openModal(product)}>
                      Edit
                    </button>
                  )}
                  {canDelete && (
                    <button className="product-delete-btn" onClick={() => handleDelete(product.id)}>
                      Delete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      
      {showModal && (
        <div className="products-modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="products-modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editingProduct ? 'Edit Product' : 'Add Product'}</h2>
            <form onSubmit={handleSubmit}>
              <input 
                type="text" 
                placeholder="Name" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required 
              />
              <input 
                type="text" 
                placeholder="Category" 
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              />
              <textarea 
                placeholder="Description" 
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows="3"
              />
              <input 
                type="number" 
                placeholder="Price" 
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                required 
              />
              <input 
                type="number" 
                placeholder="Stock" 
                value={formData.stock}
                onChange={(e) => setFormData({...formData, stock: e.target.value})}
                required 
              />
              <div className="products-modal-actions">
                <button type="button" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}