import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  IoClose,
  IoPersonCircleOutline,
  IoCheckmarkCircle,
  IoLogOutOutline,
  IoLocationOutline,
  IoPencil,
  IoTrashOutline,
} from 'react-icons/io5';
import { getShippingAddress, saveShippingAddress, deleteShippingAddress } from '../../utils/address';

export default function AccountModal({ isOpen, onClose, onLogout }) {
  const navigate = useNavigate();
  const [address, setAddress] = useState(getShippingAddress());
  const [editingAddress, setEditingAddress] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    street: '',
    city: '',
    postalCode: '',
  });

  const syncAddress = () => {
    const current = getShippingAddress();
    setAddress(current);
    if (current) {
      setFormData({
        fullName: current.fullName || '',
        phone: current.phone || '',
        street: current.street || '',
        city: current.city || '',
        postalCode: current.postalCode || '',
      });
    } else {
      setFormData({
        fullName: '',
        phone: '',
        street: '',
        city: '',
        postalCode: '',
      });
    }
  };

  useEffect(() => {
    if (isOpen) {
      syncAddress();
    }
    window.addEventListener('addressUpdated', syncAddress);
    return () => {
      window.removeEventListener('addressUpdated', syncAddress);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  let user = null;
  try {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      user = JSON.parse(userStr);
    }
  } catch (err) {
    console.error('Error parsing user data from localStorage:', err);
    user = null;
  }

  const handleLogoutClick = () => {
    localStorage.removeItem('user');
    if (onLogout) {
      onLogout();
    } else {
      onClose();
      navigate('/');
    }
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.street || !formData.city) {
      alert('Please fill in your name, street address, and city.');
      return;
    }
    const saved = saveShippingAddress(formData);
    setAddress(saved);
    setEditingAddress(false);
  };

  const handleDeleteAddress = () => {
    if (window.confirm('Are you sure you want to delete your saved shipping address?')) {
      deleteShippingAddress();
      setAddress(null);
      setEditingAddress(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 py-6 font-mono">
      <div className="w-full max-w-md bg-white border-4 border-black shadow-[8px_8px_0_#000] p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 hover:opacity-60 transition-opacity cursor-pointer p-1 border-2 border-black bg-white"
        >
          <IoClose size={20} />
        </button>

        {user ? (
          /* USER ALREADY HAS AN ACCOUNT / IS LOGGED IN */
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="bg-emerald-500 text-white text-[10px] font-black px-2 py-0.5 border-2 border-black flex items-center gap-1">
                <IoCheckmarkCircle size={14} /> LOGGED IN
              </span>
            </div>

            <h2 className="text-2xl font-black tracking-tight">
              ACCOUNT PROFILE
            </h2>

            <div className="border-3 border-black p-4 bg-gray-50 space-y-3">
              <div className="flex items-center gap-3 border-b-2 border-dashed border-black pb-3">
                <IoPersonCircleOutline size={38} className="text-[#5b5fef] shrink-0" />
                <div className="overflow-hidden">
                  <p className="text-[10px] text-gray-500 font-bold tracking-wider">
                    WELCOME BACK
                  </p>
                  <p className="font-black text-sm truncate">
                    {user.firstName
                      ? `${user.firstName} ${user.lastName || ''}`.trim()
                      : user.email
                      ? user.email.split('@')[0].toUpperCase()
                      : 'MEMBER'}
                  </p>
                </div>
              </div>

              {user.email && (
                <div>
                  <p className="text-[10px] text-gray-500 font-bold tracking-wider">
                    EMAIL ADDRESS
                  </p>
                  <p className="text-xs font-bold truncate">{user.email}</p>
                </div>
              )}
            </div>

            {/* Shipping Address Section */}
            <div className="border-3 border-black p-4 bg-white space-y-3">
              <div className="flex justify-between items-center border-b-2 border-dashed border-black pb-2">
                <div className="flex items-center gap-1.5 font-black text-xs">
                  <IoLocationOutline size={18} className="text-[#5b5fef]" />
                  <span>SHIPPING ADDRESS</span>
                </div>
                <div className="flex items-center gap-2">
                  {address && !editingAddress && (
                    <button
                      onClick={handleDeleteAddress}
                      className="text-[10px] font-bold text-red-600 hover:text-red-800 flex items-center gap-1 cursor-pointer border border-red-200 px-1.5 py-0.5 bg-red-50 hover:bg-red-100"
                      title="Delete Address"
                    >
                      <IoTrashOutline size={12} />
                      DELETE
                    </button>
                  )}
                  <button
                    onClick={() => setEditingAddress(!editingAddress)}
                    className="text-[10px] font-bold underline flex items-center gap-1 hover:text-[#5b5fef] cursor-pointer"
                  >
                    <IoPencil size={12} />
                    {editingAddress ? 'CANCEL' : address ? 'EDIT' : '+ ADD'}
                  </button>
                </div>
              </div>

              {editingAddress ? (
                <form onSubmit={handleSaveAddress} className="space-y-2.5 pt-1 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold mb-1">FULL NAME *</label>
                    <input
                      type="text"
                      placeholder="Jane Doe"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full border-2 border-black p-2 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold mb-1">PHONE NUMBER</label>
                    <input
                      type="text"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full border-2 border-black p-2 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold mb-1">STREET ADDRESS *</label>
                    <input
                      type="text"
                      placeholder="123 Main St, Apt 4B"
                      value={formData.street}
                      onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                      className="w-full border-2 border-black p-2 outline-none"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold mb-1">CITY *</label>
                      <input
                        type="text"
                        placeholder="New York"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full border-2 border-black p-2 outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold mb-1">POSTAL CODE</label>
                      <input
                        type="text"
                        placeholder="10001"
                        value={formData.postalCode}
                        onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                        className="w-full border-2 border-black p-2 outline-none"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#5b5fef] text-white font-black py-2 border-2 border-black shadow-[3px_3px_0_0_#000] cursor-pointer mt-1"
                  >
                    SAVE ADDRESS
                  </button>
                </form>
              ) : address ? (
                <div className="text-xs space-y-1 bg-gray-50 p-2.5 border border-black relative">
                  <p className="font-black">{address.fullName}</p>
                  {address.phone && <p className="text-gray-600">📞 {address.phone}</p>}
                  <p className="text-gray-700">{address.street}</p>
                  <p className="text-gray-700">
                    {address.city} {address.postalCode ? `, ${address.postalCode}` : ''}
                  </p>
                </div>
              ) : (
                <p className="text-xs text-gray-500 italic">
                  No shipping address added yet. Click + ADD to set your address.
                </p>
              )}
            </div>

            <button
              onClick={handleLogoutClick}
              className="w-full bg-red-600 text-white font-black py-3 border-3 border-black shadow-[4px_4px_0_#000] hover:shadow-[2px_2px_0_#000] hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none active:translate-x-1 active:translate-y-1 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <IoLogOutOutline size={20} />
              LOG OUT
            </button>

            <button
              onClick={onClose}
              className="w-full bg-white text-black font-black py-2.5 border-2 border-black hover:bg-gray-100 transition-colors cursor-pointer text-xs"
            >
              CLOSE
            </button>
          </div>
        ) : (
          /* USER DOES NOT HAVE AN ACCOUNT / IS LOGGED OUT */
          <div>
            <h2 className="text-2xl font-black tracking-tight mb-4">
              JOIN THE ARCHIVE
            </h2>

            <p className="text-sm text-gray-700 mb-6 leading-relaxed">
              Create an account to track orders, save favorites, and receive early
              access to drops.
            </p>

            <button
              onClick={() => {
                onClose();
                navigate('/signup');
              }}
              className="w-full bg-[#5b5fef] text-white font-black py-3 border-3 border-black shadow-[4px_4px_0_#000] hover:shadow-[2px_2px_0_#000] hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none active:translate-x-1 active:translate-y-1 transition-all mb-3 cursor-pointer"
            >
              CREATE ACCOUNT
            </button>

            <button
              onClick={() => {
                onClose();
                navigate('/login');
              }}
              className="w-full bg-white text-black font-black py-3 border-3 border-black shadow-[4px_4px_0_#000] hover:shadow-[2px_2px_0_#000] hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none active:translate-x-1 active:translate-y-1 transition-all mb-4 cursor-pointer"
            >
              LOG IN
            </button>

            <div className="text-center">
              <button
                onClick={onClose}
                className="text-sm font-bold underline hover:no-underline cursor-pointer"
              >
                Continue as Guest &rarr;
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
