import React from 'react';
import UserItem from './UserItem';

export default function UserList({ users, onEdit, onBlock, currentUserId }) {
  if (!users.length) {
    return <div className="empty">Пользователей не найдено</div>;
  }

  return (
    <div className="list">
      {users.map((user) => (
        <UserItem
          key={user.id}
          user={user}
          onEdit={onEdit}
          onBlock={onBlock}
          currentUserId={currentUserId}
        />
      ))}
    </div>
  );
}