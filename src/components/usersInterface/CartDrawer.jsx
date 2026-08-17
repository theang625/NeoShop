import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { IoClose, IoTrashOutline, IoCartOutline, IoLocationOutline, IoPencil } from 'react-icons/io5';
import {
  getCart,
  getCartTotal,
  updateCartQuantity,
  removeFromCart,
  clearCart,
} from '../../utils/cart';
import { getShippingAddress, saveShippingAddress } from '../../utils/address';

export default function CartDrawer({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState(getCart());
  const [checkoutMessage, setCheckoutMessage] = useState(null);
  const [shippingAddress, setShippingAddress] = useState(getShippingAddress());
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addressForm, setAddressForm] = useState({
    fullName: '',
    phone: '',
    street: '',
    city: '',
    postalCode: '',
  });

  const syncState = () => {
    setCartItems(getCart());
    const addr = getShippingAddress();
    setShippingAddress(addr);
    if (addr) {
      setAddressForm({
        fullName: addr.fullName || '',
        phone: addr.phone || '',
        street: addr.street || '',
        city: addr.city || '',
        postalCode: addr.postalCode || '',
      });
    }
  };

  useEffect(() => {
    if (isOpen) {
      syncState();
    }
    window.addEventListener('cartUpdated', syncState);
    window.addEventListener('addressUpdated', syncState);
    window.addEventListener('storage', syncState);
    return () => {
      window.removeEventListener('cartUpdated', syncState);
      window.removeEventListener('addressUpdated', syncState);
      window.removeEventListener('storage', syncState);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const total = getCartTotal();

  const handleCheckoutClick = () => {
    if (cartItems.length === 0) return;

    // Check if user already has shipping address
    const currentAddr = getShippingAddress();
    if (!currentAddr || !currentAddr.street || !currentAddr.fullName) {
      setShowAddressForm(true);
      return;
    }

    processCheckout(currentAddr);
  };

  const processCheckout = (addr) => {
    const destination = addr ? `${addr.street}, ${addr.city}` : 'Your saved address';
    setCheckoutMessage(`ORDER PLACED SUCCESSFULLY! SHIPPING TO: ${destination}. THANK YOU FOR SHOPPING WITH NEO-SHOP.`);
    clearCart();
    setTimeout(() => {
      setCheckoutMessage(null);
      setShowAddressForm(false);
      onClose();
      navigate('/shop');
    }, 3500);
  };

  const handleSaveAddressAndCheckout = (e) => {
    e.preventDefault();
    if (!addressForm.fullName || !addressForm.street || !addressForm.city) {
      alert('Please fill out your Full Name, Street Address, and City.');
      return;
    }
    const saved = saveShippingAddress(addressForm);
    setShippingAddress(saved);
    setShowAddressForm(false);
    processCheckout(saved);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-mono">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-md bg-white border-l-0 sm:border-l-4 border-black shadow-[-8px_0_0_#000] flex flex-col">
          {/* Header */}
          <div className="p-4 sm:p-6 border-b-4 border-black flex justify-between items-center bg-[#5b5fef] text-white">
            <div className="flex items-center gap-2">
              <IoCartOutline size={24} />
              <h2 className="text-lg sm:text-xl font-black tracking-tight">YOUR SHOPPING CART</h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 border-2 border-black bg-white text-black hover:bg-red-500 hover:text-white transition-colors cursor-pointer"
              aria-label="Close cart"
            >
              <IoClose size={20} />
            </button>
          </div>

          {/* Checkout Success Notification */}
          {checkoutMessage ? (
            <div className="p-6 sm:p-8 flex flex-col items-center justify-center flex-1 text-center space-y-4 bg-emerald-50">
              <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center border-3 border-black shadow-[4px_4px_0_0_#000]">
                <IoCartOutline size={36} />
              </div>
              <h3 className="text-lg sm:text-xl font-black text-emerald-900">ORDER CONFIRMED</h3>
              <p className="text-xs font-bold text-emerald-800 leading-relaxed max-w-xs">
                {checkoutMessage}
              </p>
            </div>
          ) : showAddressForm ? (
            /* ADDRESS ENTRY FORM BEFORE CHECKOUT */
            <div className="p-6 flex-1 overflow-y-auto space-y-4 bg-amber-50">
              <div className="border-3 border-black p-4 bg-white shadow-[4px_4px_0_0_#000]">
                <div className="flex items-center gap-2 mb-2 text-[#5b5fef]">
                  <IoLocationOutline size={22} />
                  <h3 className="font-black text-base">SHIPPING ADDRESS REQUIRED</h3>
                </div>
                <p className="text-xs text-gray-700 leading-relaxed mb-4">
                  Please enter your shipping address details before completing checkout.
                </p>

                <form onSubmit={handleSaveAddressAndCheckout} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold mb-1">FULL NAME *</label>
                    <input
                      type="text"
                      placeholder="Jane Doe"
                      value={addressForm.fullName}
                      onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
                      className="w-full border-2 border-black p-2 outline-none bg-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold mb-1">PHONE NUMBER</label>
                    <input
                      type="text"
                      placeholder="+1 (555) 000-0000"
                      value={addressForm.phone}
                      onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                      className="w-full border-2 border-black p-2 outline-none bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold mb-1">STREET ADDRESS *</label>
                    <input
                      type="text"
                      placeholder="123 Main St, Apt 4B"
                      value={addressForm.street}
                      onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                      className="w-full border-2 border-black p-2 outline-none bg-white"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold mb-1">CITY *</label>
                      <input
                        type="text"
                        placeholder="New York"
                        value={addressForm.city}
                        onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                        className="w-full border-2 border-black p-2 outline-none bg-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold mb-1">POSTAL CODE</label>
                      <input
                        type="text"
                        placeholder="10001"
                        value={addressForm.postalCode}
                        onChange={(e) => setAddressForm({ ...addressForm, postalCode: e.target.value })}
                        className="w-full border-2 border-black p-2 outline-none bg-white"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowAddressForm(false)}
                      className="flex-1 bg-white text-black font-bold py-2.5 border-2 border-black cursor-pointer text-xs"
                    >
                      BACK TO CART
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-[#5b5fef] text-white font-black py-2.5 border-2 border-black shadow-[3px_3px_0_0_#000] cursor-pointer text-xs"
                    >
                      SAVE & CHECKOUT
                    </button>
                  </div>
                </form>
              </div>
            </div>
          ) : (
            <>
              {/* Shipping Address Summary Bar */}
              {cartItems.length > 0 && (
                <div className="bg-gray-100 border-b-2 border-black p-3 text-xs flex justify-between items-center">
                  <div className="flex items-center gap-1.5 overflow-hidden">
                    <IoLocationOutline size={16} className="text-[#5b5fef] shrink-0" />
                    {shippingAddress ? (
                      <p className="truncate font-bold text-[11px]">
                        Ship to: <span className="underline">{shippingAddress.fullName}</span> ({shippingAddress.street})
                      </p>
                    ) : (
                      <p className="text-amber-700 font-bold text-[11px]">
                        ⚠️ No shipping address saved
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => setShowAddressForm(true)}
                    className="text-[10px] font-bold underline shrink-0 hover:text-[#5b5fef] cursor-pointer flex items-center gap-1"
                  >
                    <IoPencil size={11} />
                    {shippingAddress ? 'EDIT' : '+ ADD'}
                  </button>
                </div>
              )}

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3 sm:space-y-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-gray-500">
                    <p className="text-base sm:text-lg font-black text-black">YOUR CART IS EMPTY</p>
                    <p className="text-xs max-w-xs">
                      Explore the Archive Shop and add tactical footwear, jackets, or accessories to your cart!
                    </p>
                    <button
                      onClick={() => {
                        onClose();
                        navigate('/shop');
                      }}
                      className="bg-[#5b5fef] text-white font-bold text-xs px-6 py-3 border-2 border-black shadow-[4px_4px_0_0_#000] cursor-pointer"
                    >
                      BROWSE SHOP
                    </button>
                  </div>
                ) : (
                  cartItems.map((item) => {
                    const itemId = item.id !== undefined ? item.id : item.name;
                    const priceNum =
                      typeof item.price === 'number'
                        ? item.price
                        : parseFloat(String(item.price).replace(/[^0-9.]/g, '')) || 0;
                    return (
                      <div
                        key={itemId}
                        className="border-3 border-black p-2.5 sm:p-3 flex gap-2.5 sm:gap-3 bg-gray-50 relative shadow-[4px_4px_0_0_#000]"
                      >
                        <img
                          src={item.img}
                          alt={item.name}
                          className="w-16 h-16 sm:w-20 sm:h-20 object-cover border-2 border-black shrink-0"
                        />

                        <div className="flex-1 flex flex-col justify-between overflow-hidden">
                          <div className="flex justify-between items-start gap-1">
                            <div className="overflow-hidden">
                              <span className="text-[9px] font-bold text-[#5b5fef]">
                                {item.category || 'ITEM'}
                              </span>
                              <h4 className="font-black text-xs leading-tight truncate">
                                {item.name}
                              </h4>
                            </div>
                            <button
                              onClick={() => removeFromCart(itemId)}
                              className="text-gray-400 hover:text-red-600 transition-colors p-1 cursor-pointer shrink-0"
                              title="Remove item"
                            >
                              <IoTrashOutline size={16} />
                            </button>
                          </div>

                          <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-300">
                            <span className="font-black text-xs sm:text-sm">
                              ${(priceNum * (item.quantity || 1)).toFixed(2)}
                            </span>

                            {/* Quantity selector */}
                            <div className="flex items-center border-2 border-black bg-white">
                              <button
                                onClick={() =>
                                  updateCartQuantity(itemId, (item.quantity || 1) - 1)
                                }
                                className="px-2 py-0.5 font-bold hover:bg-gray-200 text-xs cursor-pointer border-r border-black"
                              >
                                -
                              </button>
                              <span className="px-2 py-0.5 text-xs font-black">
                                {item.quantity || 1}
                              </span>
                              <button
                                onClick={() =>
                                  updateCartQuantity(itemId, (item.quantity || 1) + 1)
                                }
                                className="px-2 py-0.5 font-bold hover:bg-gray-200 text-xs cursor-pointer border-l border-black"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Footer Summary */}
              {cartItems.length > 0 && (
                <div className="p-4 sm:p-6 border-t-4 border-black bg-gray-100 space-y-3 sm:space-y-4">
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-600">SUBTOTAL</span>
                      <span className="font-bold">${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">ESTIMATED SHIPPING</span>
                      <span className="font-bold text-emerald-600">FREE</span>
                    </div>
                    <div className="flex justify-between text-sm sm:text-base font-black border-t-2 border-black border-dashed pt-2 mt-2">
                      <span>TOTAL</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckoutClick}
                    className="w-full bg-[#5b5fef] text-white font-black py-3 border-3 border-black shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none active:translate-x-1 active:translate-y-1 transition-all cursor-pointer text-xs sm:text-sm"
                  >
                    PROCEED TO CHECKOUT (${total.toFixed(2)})
                  </button>

                  <div className="flex justify-between items-center text-[11px] sm:text-xs pt-1">
                    <button
                      onClick={() => clearCart()}
                      className="text-red-600 font-bold underline hover:no-underline cursor-pointer"
                    >
                      Clear Cart
                    </button>
                    <button
                      onClick={onClose}
                      className="font-bold underline hover:no-underline cursor-pointer"
                    >
                      Continue Shopping &rarr;
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
