import React, { useState } from 'react';
import { isAdmin, loginUser, ADMIN_CREDENTIALS } from '../../utils/auth';
import { IoLockClosedOutline, IoWarningOutline } from 'react-icons/io5';

export default function ProtectedAdminRoute({ children }) {
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // 1. If user is already authenticated as Admin, grant access
  if (isAdmin()) {
    return children;
  }

  // 2. Otherwise, present Admin Security Authentication prompt
  const handleAdminAuthSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    const res = loginUser(ADMIN_CREDENTIALS.email, passwordInput);
    if (res.success && res.user.role === 'ADMIN') {
      window.location.reload();
    } else {
      setErrorMsg('Access Denied: Invalid Admin Password.');
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-mono flex items-center justify-center p-4">
      <div className="bg-gray-900 border-4 border-red-600 p-6 sm:p-8 max-w-md w-full shadow-[8px_8px_0_0_#ef4444] space-y-6 text-center">
        <div className="w-16 h-16 bg-red-600 text-white border-2 border-white mx-auto flex items-center justify-center text-3xl">
          <IoLockClosedOutline />
        </div>

        <div className="space-y-2">
          <span className="text-[10px] font-black bg-red-600 text-white px-2 py-0.5 tracking-wider">
            RESTRICTED ACCESS
          </span>
          <h2 className="text-2xl font-black tracking-tight">ADMIN CONTROL CENTER</h2>
          <p className="text-xs font-bold text-gray-400">
            Access to this area requires master Admin authorization. Enter password to authenticate.
          </p>
        </div>

        <form onSubmit={handleAdminAuthSubmit} className="space-y-4 text-left">
          <div>
            <label className="block text-xs font-bold mb-1 text-gray-300">ADMIN MASTER PASSWORD</label>
            <input
              type="password"
              required
              placeholder="Enter admin password..."
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              className="w-full bg-gray-900 border-2 border-red-600 p-3 text-xs font-bold text-white outline-none focus:bg-black"
            />
          </div>

          {errorMsg && (
            <div className="p-3 bg-red-950 border border-red-500 text-red-400 text-xs font-bold flex items-center gap-2">
              <IoWarningOutline size={18} /> {errorMsg}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-red-600 text-white p-3 font-black text-xs border-2 border-white hover:bg-white hover:text-black transition-colors cursor-pointer tracking-wider"
          >
            AUTHENTICATE ADMIN ACCESS &rarr;
          </button>
        </form>

        <div className="pt-2 border-t border-gray-800 text-center">
          <a href="/" className="text-xs font-bold text-gray-400 hover:text-white hover:underline">
            &larr; Return to Storefront
          </a>
        </div>
      </div>
    </div>
  );
}
