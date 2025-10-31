import React from "react";

export default function Header({ user, onLogin, onLogout }) {
  return (
    <header className="bg-red-500 text-white p-4 shadow flex justify-between items-center">
      <div className="text-2xl font-bold">Momo Sale</div>

      <nav className="flex items-center gap-4">
        {user ? (
          <>
            <span className="font-medium">{user.name || user.email}</span>
            <button
              onClick={onLogout}
              className="px-3 py-1 bg-white text-red-500 rounded hover:bg-gray-100"
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={onLogin}
            className="px-3 py-1 bg-white text-red-500 rounded hover:bg-gray-100"
          >
            Login with Google
          </button>
        )}
      </nav>
    </header>
  );
}
