import React, { useEffect, useState } from 'react';

export default function UserModal({ open, user, onClose, onSubmit }) {
  const [email, setEmail] = useState('');
  const [first_name, setFirstName] = useState('');
  const [last_name, setLastName] = useState('');
  const [role, setRole] = useState('user');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (open && user) {
      setEmail(user.email || '');
      setFirstName(user.first_name || '');
      setLastName(user.last_name || '');
      setRole(user.role || 'user');
      setPassword('');
    } else if (!open) {
      setEmail('');
      setFirstName('');
      setLastName('');
      setRole('user');
      setPassword('');
    }
  }, [open, user]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    const updateData = {
      email: email.trim(),
      first_name: first_name.trim(),
      last_name: last_name.trim(),
      role: role,
    };
    
    if (password.trim()) {
      updateData.password = password.trim();
    }

    onSubmit(updateData);
  };

  return (
    <div className="backdrop" onMouseDown={onClose}>
      <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <div className="modal__title">Редактирование пользователя</div>
          <button className="iconBtn" onClick={onClose}>✕</button>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <label className="label">
            Email
            <input
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className="label">
            Имя
            <input
              className="input"
              value={first_name}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
          </label>

          <label className="label">
            Фамилия
            <input
              className="input"
              value={last_name}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </label>

          <label className="label">
            Роль
            <select className="input" value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="user">Пользователь</option>
              <option value="seller">Продавец</option>
              <option value="admin">Администратор</option>
            </select>
          </label>

          <label className="label">
            Новый пароль (оставьте пустым, чтобы не менять)
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Новый пароль"
            />
          </label>

          <div className="modal__footer">
            <button type="button" className="btn" onClick={onClose}>
              Отмена
            </button>
            <button type="submit" className="btn btn--primary">
              Сохранить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}