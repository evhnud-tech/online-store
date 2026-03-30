import React from 'react';

export default function UserItem({ user, onEdit, onBlock, currentUserId }) {
  const isCurrentUser = user.id === currentUserId;

  return (
    <div className="userRow">
      <div className="userMain">
        <span className="userMain__id">#{user.id.slice(0, 8)}</span>
        <span className="userMain__name">{user.first_name} {user.last_name}</span>
        <span className="userMain__email">{user.email}</span>
        <span className="userMain__role">{user.role}</span>
        <span className={`userMain__status ${user.isActive ? 'active' : 'blocked'}`}>
          {user.isActive ? 'Активен' : 'Заблокирован'}
        </span>
      </div>
      <div className="userActions">
        <button className="btn" onClick={() => onEdit(user)}>
          ✎
        </button>
        {!isCurrentUser && user.isActive && (
          <button className="btn btn--danger" onClick={() => onBlock(user.id)}>
            🚫 Заблокировать
          </button>
        )}
      </div>
    </div>
  );
}