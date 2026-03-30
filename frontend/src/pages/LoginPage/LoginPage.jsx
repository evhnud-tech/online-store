import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../api';
import './LoginPage.scss';

export default function LoginPage() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [registerData, setRegisterData] = useState({
    email: '', first_name: '', last_name: '', password: '', confirmPassword: ''
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.login({ email, password });
      navigate('/products');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (registerData.password !== registerData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await api.register({
        email: registerData.email,
        first_name: registerData.first_name,
        last_name: registerData.last_name,
        password: registerData.password
      });
      await api.login({ email: registerData.email, password: registerData.password });
      navigate('/products');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Online Cats</h1>
        
        <div className="login-tabs">
          <button 
            className={`login-tab ${isLogin ? 'active' : ''}`} 
            onClick={() => { setIsLogin(true); setError(''); }}
          >
            Login
          </button>
          <button 
            className={`login-tab ${!isLogin ? 'active' : ''}`} 
            onClick={() => { setIsLogin(false); setError(''); }}
          >
            Register
          </button>
        </div>
        
        {error && <div className="login-error">{error}</div>}
        
        {isLogin ? (
          <form onSubmit={handleLogin} className="login-form">
            <input 
              type="email" 
              placeholder="Email" 
              className="login-input"
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
            <input 
              type="password" 
              placeholder="Password" 
              className="login-input"
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
            <button type="submit" className="login-button" disabled={loading}>
              {loading ? 'Loading...' : 'Login'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="login-form">
            <input 
              type="email" 
              placeholder="Email" 
              className="login-input"
              value={registerData.email} 
              onChange={(e) => setRegisterData({...registerData, email: e.target.value})} 
              required 
            />
            <input 
              type="text" 
              placeholder="First Name" 
              className="login-input"
              value={registerData.first_name} 
              onChange={(e) => setRegisterData({...registerData, first_name: e.target.value})} 
              required 
            />
            <input 
              type="text" 
              placeholder="Last Name" 
              className="login-input"
              value={registerData.last_name} 
              onChange={(e) => setRegisterData({...registerData, last_name: e.target.value})} 
              required 
            />
            <input 
              type="password" 
              placeholder="Password" 
              className="login-input"
              value={registerData.password} 
              onChange={(e) => setRegisterData({...registerData, password: e.target.value})} 
              required 
            />
            <input 
              type="password" 
              placeholder="Confirm Password" 
              className="login-input"
              value={registerData.confirmPassword} 
              onChange={(e) => setRegisterData({...registerData, confirmPassword: e.target.value})} 
              required 
            />
            <button type="submit" className="login-button" disabled={loading}>
              {loading ? 'Loading...' : 'Register'}
            </button>
          </form>
        )}
        
        <div className="login-test-accounts">
          <p>Test accounts:</p>
          <p>admin@example.com / admin123</p>
          <p>seller@example.com / seller123</p>
          <p>user@example.com / user123</p>
        </div>
      </div>
    </div>
  );
}