import React from 'react'

export default function UserCard({ user, onClick }) {
  return (
    <div
      className="bg-gray-800 p-4 rounded-xl shadow-lg cursor-pointer hover:bg-gray-700 transition"
      onClick={onClick}
    >
      <img
        src={user.picture}
        alt="pic"
        className="w-16 h-16 rounded-full mx-auto"
      />
      <h2 className="text-center mt-2">{user.username}</h2>
    </div>
  );
}
