import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  IoClose,
  IoTrashOutline,
  IoCartOutline,
  IoLocationOutline,
  IoCardOutline,
  IoCashOutline,
  IoQrCodeOutline,
  IoCheckmarkCircle,
  IoArrowBack,
  IoShieldCheckmarkOutline,
  IoPricetagOutline,
  IoArrowForward,
  IoScanOutline,
  IoAdd,
  IoRemove,
  IoBagHandleOutline,
} from 'react-icons/io5';
import {
  getCart,
  getCartTotal,
  updateCartQuantity,
  removeFromCart,
  clearCart,
} from '../../utils/cart';
import { getShippingAddress, saveShippingAddress } from '../../utils/address';
import { createOrder } from '../../utils/orders';
import { validatePromo } from '../../utils/promos';
import { getSettings } from '../../utils/settings';

export default function CartDrawer({ isOpen, onClose }) {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState(getCart());
  const [shippingAddress, setShippingAddress] = useState(getShippingAddress());
  const [settings, setSettings] = useState(getSettings());

  // Step state: 'cart' | 'address' | 'payment' | 'success'
  const [checkoutStep, setCheckoutStep] = useState('cart');

  // Address form
  const [addressForm, setAddressForm] = useState({
    fullName: '',
    phone: '',
    street: '',
    city: '',
    postalCode: '',
  });

  // Promo Code state
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');

  // Payment method: 'cod' | 'card' | 'qr'
  const [paymentMethod, setPaymentMethod] = useState('cod');

  // Credit card details
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: '',
  });

  // Completed order receipt
  const [completedOrder, setCompletedOrder] = useState(null);

  const syncState = () => {
    setCartItems(getCart());
    setSettings(getSettings());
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
      setCheckoutStep('cart');
      setAppliedPromo(null);
      setPromoInput('');
      setPromoError('');
    }
    window.addEventListener('cartUpdated', syncState);
    window.addEventListener('addressUpdated', syncState);
    window.addEventListener('settingsUpdated', syncAllState);
    window.addEventListener('themeUpdated', syncState);
    window.addEventListener('storage', syncState);
    return () => {
      window.removeEventListener('cartUpdated', syncState);
      window.removeEventListener('addressUpdated', syncState);
      window.removeEventListener('settingsUpdated', syncAllState);
      window.removeEventListener('themeUpdated', syncState);
      window.removeEventListener('storage', syncState);
    };
  }, [isOpen]);

  const syncAllState = () => {
    syncState();
  };

  if (!isOpen) return null;

  const subtotal = getCartTotal();

  // Shipping Calculation
  const freeThreshold = settings.freeShippingThreshold || 200;
  const isFreeShipping = subtotal >= freeThreshold || appliedPromo?.promo?.type === 'shipping';
  const shippingFee = cartItems.length === 0 ? 0 : isFreeShipping ? 0 : 15.0;
  const shippingProgress = Math.min(100, (subtotal / freeThreshold) * 100);

  // Discount Calculation
  const discountAmount = appliedPromo ? appliedPromo.discountAmount : 0;

  // Tax Calculation
  const taxRate = settings.taxRate || 8;
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxFee = (taxableAmount * taxRate) / 100;

  // Grand Total
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee + taxFee);

  // Promo Handlers
  const handleApplyPromo = (codeToApply = promoInput) => {
    setPromoError('');
    if (!codeToApply.trim()) return;
    const res = validatePromo(codeToApply, subtotal);
    if (res.valid) {
      setAppliedPromo(res);
      setPromoError('');
    } else {
      setAppliedPromo(null);
      setPromoError(res.message);
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoInput('');
    setPromoError('');
  };

  // Quantity Handlers
  const handleQtyChange = (id, delta) => {
    const item = cartItems.find((i) => (i.id !== undefined ? i.id === id : i.name === id));
    if (item) {
      const newQty = (item.quantity || 1) + delta;
      updateCartQuantity(id, newQty);
    }
  };

  const handleRemoveItem = (id) => {
    removeFromCart(id);
  };

  // Step Handlers
  const handleProceedToAddress = () => {
    if (cartItems.length === 0) return;
    if (shippingAddress && shippingAddress.fullName && shippingAddress.street) {
      setCheckoutStep('payment');
    } else {
      setCheckoutStep('address');
    }
  };

  const handleSaveAddressForm = (e) => {
    e.preventDefault();
    if (!addressForm.fullName || !addressForm.street || !addressForm.city) {
      alert('Please fill in required address fields');
      return;
    }
    saveShippingAddress(addressForm);
    setShippingAddress(addressForm);
    setCheckoutStep('payment');
  };

  // Place Order Handler
  const handlePlaceOrder = () => {
    let paymentLabel = 'Cash on Delivery';
    if (paymentMethod === 'card') {
      const last4 = cardDetails.number ? cardDetails.number.slice(-4) : '4242';
      paymentLabel = `Credit Card (**** ${last4})`;
    } else if (paymentMethod === 'qr') {
      paymentLabel = 'CyberPay QR Scan';
    }

    const orderData = {
      customer: {
        fullName: shippingAddress?.fullName || addressForm.fullName || 'Valued Customer',
        email: shippingAddress?.email || 'customer@neoshop.io',
        phone: shippingAddress?.phone || addressForm.phone || 'N/A',
        address: `${shippingAddress?.street || addressForm.street}`,
        city: `${shippingAddress?.city || addressForm.city}`,
        postalCode: `${shippingAddress?.postalCode || addressForm.postalCode}`,
      },
      items: cartItems.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity || 1,
        category: item.category || 'General',
      })),
      paymentMethod: paymentLabel,
      subtotal,
      discount: discountAmount,
      tax: taxFee,
      shipping: shippingFee,
      total: grandTotal,
    };

    const newOrder = createOrder(orderData);
    setCompletedOrder(newOrder);
    clearCart();
    setCheckoutStep('success');
  };

  const totalItemCount = cartItems.reduce((acc, i) => acc + (i.quantity || 1), 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-mono text-black dark:text-white">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-xs transition-opacity duration-300 animate-fade-in"
        onClick={onClose}
      />

      {/* Drawer Container Panel */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-gray-950 border-l-0 sm:border-l-4 border-black dark:border-gray-800 shadow-2xl flex flex-col h-[100dvh] justify-between transition-transform duration-300">
          
          {/* DRAWER HEADER */}
          <div className="bg-black dark:bg-gray-900 text-white p-3.5 sm:p-4 border-b-4 border-black dark:border-gray-800 shrink-0 space-y-2.5">
            {/* Mobile Touch Drag Handle Visual Indicator */}
            <div className="sm:hidden w-10 h-1 bg-gray-600 rounded-full mx-auto mb-1" />

            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                {checkoutStep !== 'cart' && checkoutStep !== 'success' && (
                  <button
                    onClick={() =>
                      setCheckoutStep(checkoutStep === 'payment' ? 'address' : 'cart')
                    }
                    className="p-1.5 bg-gray-800 hover:bg-gray-700 text-white border border-gray-600 transition-colors cursor-pointer"
                    aria-label="Go Back"
                  >
                    <IoArrowBack size={18} />
                  </button>
                )}
                <h2 className="text-lg sm:text-xl font-black tracking-tight flex items-center gap-2">
                  <IoCartOutline className="text-[#5b5fef]" size={22} />
                  <span>YOUR BAG</span>
                  {totalItemCount > 0 && (
                    <span className="bg-[#5b5fef] text-white text-[10px] font-black px-2 py-0.5 border border-white">
                      {totalItemCount} {totalItemCount === 1 ? 'ITEM' : 'ITEMS'}
                    </span>
                  )}
                </h2>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 bg-red-600 hover:bg-red-700 text-white border border-black dark:border-white transition-colors cursor-pointer shadow-[2px_2px_0_0_#fff]"
                aria-label="Close Cart"
              >
                <IoClose size={18} />
              </button>
            </div>

            {/* STEP PROGRESS WIZARD BAR (RESPONSIVE FOR MOBILE) */}
            <div className="grid grid-cols-4 gap-1 text-[9px] font-black text-center pt-1">
              <div
                className={`py-1 px-0.5 border-b-3 transition-all flex items-center justify-center gap-1 ${
                  checkoutStep === 'cart'
                    ? 'border-[#5b5fef] text-white bg-[#5b5fef]/20 font-black'
                    : 'border-gray-800 text-gray-400'
                }`}
              >
                <span className="text-[#5b5fef]">01</span>
                <span>BAG</span>
              </div>
              <div
                className={`py-1 px-0.5 border-b-3 transition-all flex items-center justify-center gap-1 ${
                  checkoutStep === 'address'
                    ? 'border-[#5b5fef] text-white bg-[#5b5fef]/20 font-black'
                    : 'border-gray-800 text-gray-400'
                }`}
              >
                <span className="text-[#5b5fef]">02</span>
                <span>ADDR</span>
              </div>
              <div
                className={`py-1 px-0.5 border-b-3 transition-all flex items-center justify-center gap-1 ${
                  checkoutStep === 'payment'
                    ? 'border-[#5b5fef] text-white bg-[#5b5fef]/20 font-black'
                    : 'border-gray-800 text-gray-400'
                }`}
              >
                <span className="text-[#5b5fef]">03</span>
                <span>PAY</span>
              </div>
              <div
                className={`py-1 px-0.5 border-b-3 transition-all flex items-center justify-center gap-1 ${
                  checkoutStep === 'success'
                    ? 'border-emerald-400 text-emerald-400 bg-emerald-500/20 font-black'
                    : 'border-gray-800 text-gray-400'
                }`}
              >
                <span className="text-emerald-400">04</span>
                <span>DONE</span>
              </div>
            </div>
          </div>

          {/* DRAWER BODY (SCROLLABLE AREA) */}
          <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-4 bg-gray-50 dark:bg-gray-900 overscroll-contain">
            {/* STEP 1: CART ITEMS VIEW */}
            {checkoutStep === 'cart' && (
              <>
                {/* FREE SHIPPING PROGRESS BAR */}
                <div className="bg-white dark:bg-gray-800 border-2 border-black dark:border-gray-700 p-3 shadow-[3px_3px_0_0_#000] dark:shadow-[3px_3px_0_0_#333] space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="flex items-center gap-1.5 text-black dark:text-white">
                      <span>🚚</span> EXPRESS SHIPPING
                    </span>
                    <span className="text-[#5b5fef] dark:text-purple-400 font-black text-[11px]">
                      {isFreeShipping ? 'FREE UNLOCKED! ⚡' : `$${subtotal.toFixed(2)} / $${freeThreshold}`}
                    </span>
                  </div>

                  <div className="w-full bg-gray-200 dark:bg-gray-700 h-2.5 border border-black dark:border-gray-600 p-0.5 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-[#5b5fef] to-purple-500 h-full transition-all duration-500"
                      style={{ width: `${shippingProgress}%` }}
                    />
                  </div>

                  <p className="text-[10px] text-gray-600 dark:text-gray-400 font-bold">
                    {isFreeShipping
                      ? '✓ You qualify for complimentary priority express delivery!'
                      : `Add $${(freeThreshold - subtotal).toFixed(2)} more to unlock FREE Express Shipping.`}
                  </p>
                </div>

                {/* EMPTY CART STATE */}
                {cartItems.length === 0 ? (
                  <div className="py-12 sm:py-16 text-center space-y-4 px-2">
                    <div className="w-16 h-16 bg-gray-200 dark:bg-gray-800 border-2 border-black dark:border-gray-700 mx-auto flex items-center justify-center text-3xl text-black dark:text-white shadow-[3px_3px_0_0_#000]">
                      <IoBagHandleOutline />
                    </div>
                    <div className="space-y-1">
                      <p className="font-black text-base sm:text-lg">YOUR BAG IS CURRENTLY EMPTY</p>
                      <p className="text-xs font-bold text-gray-500 dark:text-gray-400 max-w-xs mx-auto">
                        Explore our tactical cyberwear drops & gear up your inventory.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        onClose();
                        navigate('/shop');
                      }}
                      className="w-full bg-[#5b5fef] text-white px-6 py-3.5 font-black text-xs border-2 border-black shadow-[4px_4px_0_0_#000] hover:bg-black dark:hover:bg-purple-600 transition-all cursor-pointer"
                    >
                      EXPLORE STORE CATALOG &rarr;
                    </button>
                  </div>
                ) : (
                  /* CART ITEM LIST */
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs font-black text-gray-600 dark:text-gray-400 border-b-2 border-gray-300 dark:border-gray-800 pb-1.5">
                      <span>ITEMS IN BAG ({totalItemCount})</span>
                      <button
                        onClick={() => clearCart()}
                        className="text-red-600 dark:text-red-400 hover:underline cursor-pointer text-[11px] font-black"
                      >
                        CLEAR ALL
                      </button>
                    </div>

                    {cartItems.map((item) => {
                      const itemPrice =
                        typeof item.price === 'number'
                          ? item.price
                          : parseFloat(String(item.price).replace(/[^0-9.]/g, '')) || 0;
                      const itemTotal = itemPrice * (item.quantity || 1);
                      const itemKey = item.id !== undefined ? item.id : item.name;

                      return (
                        <div
                          key={itemKey}
                          className="bg-white dark:bg-gray-800 border-2 border-black dark:border-gray-700 p-3 shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#333] flex gap-3 items-center relative"
                        >
                          <img
                            src={item.img}
                            alt={item.name}
                            className="w-16 h-16 sm:w-20 sm:h-20 object-cover border-2 border-black dark:border-gray-600 shrink-0 bg-gray-100 dark:bg-gray-900"
                          />

                          <div className="flex-1 min-w-0 space-y-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[9px] font-black bg-[#5b5fef] text-white px-1.5 py-0.5 tracking-wider uppercase">
                                {item.category || 'GEAR'}
                              </span>
                              <span className="text-xs font-black text-[#5b5fef] dark:text-purple-400">
                                ${itemTotal.toFixed(2)}
                              </span>
                            </div>

                            <p className="font-black text-xs sm:text-sm truncate leading-tight text-black dark:text-white">
                              {item.name}
                            </p>

                            <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400">
                              Unit Price: ${itemPrice.toFixed(2)}
                            </p>

                            {/* MOBILE-OPTIMIZED QUANTITY STEPPER */}
                            <div className="flex items-center justify-between pt-1">
                              <div className="flex items-center border-2 border-black dark:border-gray-600 bg-gray-100 dark:bg-gray-900">
                                <button
                                  onClick={() => handleQtyChange(itemKey, -1)}
                                  className="w-7 h-7 sm:w-6 sm:h-6 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-700 text-xs font-black text-black dark:text-white cursor-pointer active:scale-95"
                                  aria-label="Decrease quantity"
                                >
                                  <IoRemove size={14} />
                                </button>
                                <span className="px-2.5 text-xs font-black text-black dark:text-white min-w-[20px] text-center">
                                  {item.quantity || 1}
                                </span>
                                <button
                                  onClick={() => handleQtyChange(itemKey, 1)}
                                  className="w-7 h-7 sm:w-6 sm:h-6 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-700 text-xs font-black text-black dark:text-white cursor-pointer active:scale-95"
                                  aria-label="Increase quantity"
                                >
                                  <IoAdd size={14} />
                                </button>
                              </div>

                              <button
                                onClick={() => handleRemoveItem(itemKey)}
                                className="p-1.5 text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 border border-transparent hover:border-red-500 transition-colors cursor-pointer"
                                title="Remove item"
                                aria-label="Remove item"
                              >
                                <IoTrashOutline size={18} />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {/* PROMO CODE SECTION */}
                    <div className="bg-white dark:bg-gray-800 border-2 border-black dark:border-gray-700 p-3 shadow-[3px_3px_0_0_#000] dark:shadow-[3px_3px_0_0_#333] space-y-2 mt-4">
                      <div className="flex items-center justify-between text-xs font-black">
                        <span className="flex items-center gap-1.5">
                          <IoPricetagOutline className="text-[#5b5fef]" /> PROMO CODE
                        </span>
                        {appliedPromo && (
                          <button
                            onClick={handleRemovePromo}
                            className="text-[10px] text-red-600 dark:text-red-400 hover:underline cursor-pointer font-black"
                          >
                            REMOVE
                          </button>
                        )}
                      </div>

                      {appliedPromo ? (
                        <div className="bg-emerald-50 dark:bg-emerald-950/60 border-2 border-emerald-500 p-2.5 text-xs font-bold text-emerald-800 dark:text-emerald-300 flex justify-between items-center">
                          <span>✓ {appliedPromo.promo.code}: {appliedPromo.promo.description}</span>
                          <span className="font-black text-sm">-${discountAmount.toFixed(2)}</span>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex gap-1.5">
                            <input
                              type="text"
                              placeholder="PROMO CODE (e.g. NEO10)"
                              value={promoInput}
                              onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                              className="flex-1 border-2 border-black dark:border-gray-600 p-2 text-xs font-bold uppercase outline-none bg-gray-50 dark:bg-gray-900 text-black dark:text-white focus:border-[#5b5fef]"
                            />
                            <button
                              onClick={() => handleApplyPromo()}
                              className="bg-black dark:bg-purple-600 text-white px-3.5 py-2 text-xs font-black hover:bg-[#5b5fef] transition-colors cursor-pointer border border-black"
                            >
                              APPLY
                            </button>
                          </div>

                          {promoError && (
                            <p className="text-[10px] font-black text-red-600 dark:text-red-400">{promoError}</p>
                          )}

                          {/* PROMO SUGGESTIONS PILLS */}
                          <div className="flex flex-wrap items-center gap-1.5 pt-1">
                            <span className="text-[9px] font-black text-gray-500 dark:text-gray-400">TAP TO APPLY:</span>
                            {[
                              { code: 'NEO10', label: '10% OFF' },
                              { code: 'CYBER20', label: '20% OFF' },
                              { code: 'FREESHIP', label: 'FREE SHIP' },
                            ].map((p) => (
                              <button
                                key={p.code}
                                onClick={() => {
                                  setPromoInput(p.code);
                                  handleApplyPromo(p.code);
                                }}
                                className="text-[10px] font-black bg-gray-100 dark:bg-gray-700 border border-black dark:border-gray-600 text-black dark:text-white px-2 py-1 hover:bg-[#5b5fef] hover:text-white active:scale-95 transition-all cursor-pointer shadow-[1px_1px_0_0_#000]"
                              >
                                {p.code} ({p.label})
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* STEP 2: SHIPPING ADDRESS VIEW */}
            {checkoutStep === 'address' && (
              <div className="space-y-4">
                <div className="bg-white dark:bg-gray-800 border-2 border-black dark:border-gray-700 p-4 shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#333] space-y-3">
                  <h3 className="font-black text-sm flex items-center gap-2 border-b-2 border-black dark:border-gray-700 pb-2">
                    <IoLocationOutline size={18} className="text-[#5b5fef]" /> ENTER SHIPPING ADDRESS
                  </h3>

                  <form onSubmit={handleSaveAddressForm} className="space-y-3 text-xs font-bold">
                    <div>
                      <label className="block mb-1 text-gray-700 dark:text-gray-300">FULL NAME *</label>
                      <input
                        type="text"
                        required
                        value={addressForm.fullName}
                        onChange={(e) =>
                          setAddressForm({ ...addressForm, fullName: e.target.value })
                        }
                        className="w-full border-2 border-black dark:border-gray-600 p-2.5 outline-none bg-gray-50 dark:bg-gray-900 text-black dark:text-white focus:border-[#5b5fef]"
                        placeholder="Alex Vance"
                      />
                    </div>

                    <div>
                      <label className="block mb-1 text-gray-700 dark:text-gray-300">PHONE NUMBER *</label>
                      <input
                        type="tel"
                        required
                        value={addressForm.phone}
                        onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                        className="w-full border-2 border-black dark:border-gray-600 p-2.5 outline-none bg-gray-50 dark:bg-gray-900 text-black dark:text-white focus:border-[#5b5fef]"
                        placeholder="+1 (555) 019-2831"
                      />
                    </div>

                    <div>
                      <label className="block mb-1 text-gray-700 dark:text-gray-300">STREET ADDRESS *</label>
                      <input
                        type="text"
                        required
                        value={addressForm.street}
                        onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                        className="w-full border-2 border-black dark:border-gray-600 p-2.5 outline-none bg-gray-50 dark:bg-gray-900 text-black dark:text-white focus:border-[#5b5fef]"
                        placeholder="104 Tech Boulevard, Sector 7"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block mb-1 text-gray-700 dark:text-gray-300">CITY *</label>
                        <input
                          type="text"
                          required
                          value={addressForm.city}
                          onChange={(e) =>
                            setAddressForm({ ...addressForm, city: e.target.value })
                          }
                          className="w-full border-2 border-black dark:border-gray-600 p-2.5 outline-none bg-gray-50 dark:bg-gray-900 text-black dark:text-white focus:border-[#5b5fef]"
                          placeholder="Neo Tokyo"
                        />
                      </div>

                      <div>
                        <label className="block mb-1 text-gray-700 dark:text-gray-300">POSTAL CODE</label>
                        <input
                          type="text"
                          value={addressForm.postalCode}
                          onChange={(e) =>
                            setAddressForm({ ...addressForm, postalCode: e.target.value })
                          }
                          className="w-full border-2 border-black dark:border-gray-600 p-2.5 outline-none bg-gray-50 dark:bg-gray-900 text-black dark:text-white focus:border-[#5b5fef]"
                          placeholder="90210"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#5b5fef] text-white p-3.5 font-black text-xs border-2 border-black shadow-[4px_4px_0_0_#000] hover:bg-black dark:hover:bg-purple-600 transition-all cursor-pointer mt-2 flex items-center justify-center gap-2"
                    >
                      PROCEED TO PAYMENT <IoArrowForward size={16} />
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* STEP 3: PAYMENT METHOD VIEW */}
            {checkoutStep === 'payment' && (
              <div className="space-y-4">
                {/* Shipping Summary Box */}
                <div className="bg-white dark:bg-gray-800 border-2 border-black dark:border-gray-700 p-3 shadow-[3px_3px_0_0_#000] dark:shadow-[3px_3px_0_0_#333] space-y-1 text-xs">
                  <div className="flex justify-between font-black border-b border-gray-200 dark:border-gray-700 pb-1">
                    <span className="flex items-center gap-1">
                      <IoLocationOutline className="text-[#5b5fef]" /> DELIVERING TO:
                    </span>
                    <button
                      onClick={() => setCheckoutStep('address')}
                      className="text-[#5b5fef] dark:text-purple-400 hover:underline cursor-pointer text-[10px] font-black"
                    >
                      EDIT ADDRESS
                    </button>
                  </div>
                  <p className="font-black text-black dark:text-white">{shippingAddress?.fullName || addressForm.fullName}</p>
                  <p className="text-gray-600 dark:text-gray-400">{shippingAddress?.street || addressForm.street}</p>
                  <p className="text-gray-600 dark:text-gray-400">{shippingAddress?.city || addressForm.city}</p>
                </div>

                {/* PAYMENT METHOD SELECTOR */}
                <div className="bg-white dark:bg-gray-800 border-2 border-black dark:border-gray-700 p-3.5 sm:p-4 shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#333] space-y-3">
                  <h3 className="font-black text-xs sm:text-sm border-b-2 border-black dark:border-gray-700 pb-2 flex items-center gap-1.5">
                    <IoCardOutline className="text-[#5b5fef]" /> SELECT PAYMENT METHOD
                  </h3>

                  <div className="space-y-2.5">
                    {/* Option 1: Cash on Delivery */}
                    <div
                      onClick={() => setPaymentMethod('cod')}
                      className={`p-3 border-2 border-black dark:border-gray-700 flex items-center justify-between cursor-pointer transition-all ${
                        paymentMethod === 'cod'
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-600 shadow-[3px_3px_0_0_#000]'
                          : 'bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <IoCashOutline size={22} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <div>
                          <p className="font-black text-xs">CASH ON DELIVERY (COD)</p>
                          <p className="text-[10px] font-bold text-gray-500 dark:text-gray-400">
                            Pay in cash upon physical item delivery.
                          </p>
                        </div>
                      </div>
                      <input
                        type="radio"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="accent-[#5b5fef]"
                      />
                    </div>

                    {/* Option 2: Credit / Debit Card */}
                    <div
                      onClick={() => setPaymentMethod('card')}
                      className={`p-3 border-2 border-black dark:border-gray-700 space-y-3 cursor-pointer transition-all ${
                        paymentMethod === 'card'
                          ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-600 shadow-[3px_3px_0_0_#000]'
                          : 'bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <IoCardOutline size={22} className="text-blue-600 dark:text-blue-400 shrink-0" />
                          <div>
                            <p className="font-black text-xs">CREDIT / DEBIT CARD</p>
                            <p className="text-[10px] font-bold text-gray-500 dark:text-gray-400">
                              Instant 256-bit SSL encrypted card checkout.
                            </p>
                          </div>
                        </div>
                        <input
                          type="radio"
                          checked={paymentMethod === 'card'}
                          onChange={() => setPaymentMethod('card')}
                          className="accent-[#5b5fef]"
                        />
                      </div>

                      {paymentMethod === 'card' && (
                        <div className="pt-2 border-t border-gray-300 dark:border-gray-700 space-y-2 text-xs font-bold">
                          <input
                            type="text"
                            placeholder="CARD NUMBER (4242 4242 4242 4242)"
                            value={cardDetails.number}
                            onChange={(e) =>
                              setCardDetails({ ...cardDetails, number: e.target.value })
                            }
                            className="w-full border-2 border-black dark:border-gray-600 p-2 bg-white dark:bg-gray-900 text-black dark:text-white"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              placeholder="EXPIRY (MM/YY)"
                              value={cardDetails.expiry}
                              onChange={(e) =>
                                setCardDetails({ ...cardDetails, expiry: e.target.value })
                              }
                              className="w-full border-2 border-black dark:border-gray-600 p-2 bg-white dark:bg-gray-900 text-black dark:text-white"
                            />
                            <input
                              type="password"
                              placeholder="CVV (123)"
                              maxLength={4}
                              value={cardDetails.cvv}
                              onChange={(e) =>
                                setCardDetails({ ...cardDetails, cvv: e.target.value })
                              }
                              className="w-full border-2 border-black dark:border-gray-600 p-2 bg-white dark:bg-gray-900 text-black dark:text-white"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Option 3: CyberPay QR Scan */}
                    <div
                      onClick={() => setPaymentMethod('qr')}
                      className={`p-3 border-2 border-black dark:border-gray-700 space-y-3 cursor-pointer transition-all ${
                        paymentMethod === 'qr'
                          ? 'bg-purple-50 dark:bg-purple-950/60 border-purple-600 shadow-[3px_3px_0_0_#000]'
                          : 'bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <IoQrCodeOutline size={22} className="text-purple-600 dark:text-purple-400 shrink-0" />
                          <div>
                            <p className="font-black text-xs">CYBERPAY QR SCAN</p>
                            <p className="text-[10px] font-bold text-gray-500 dark:text-gray-400">
                              Instant QR code payment via mobile banking or crypto wallet.
                            </p>
                          </div>
                        </div>
                        <input
                          type="radio"
                          checked={paymentMethod === 'qr'}
                          onChange={() => setPaymentMethod('qr')}
                          className="accent-[#5b5fef]"
                        />
                      </div>

                      {/* DISPLAY INTERACTIVE QR CODE SCAN GRAPHIC */}
                      {paymentMethod === 'qr' && (
                        <div className="pt-3 border-t-2 border-black dark:border-gray-700 bg-white dark:bg-gray-900 p-3.5 text-center space-y-2.5">
                          <div className="inline-flex items-center gap-1 bg-purple-600 text-white text-[10px] font-black px-2.5 py-1 border border-black dark:border-white animate-pulse">
                            <IoScanOutline size={14} /> SCAN TO PAY: ${grandTotal.toFixed(2)}
                          </div>

                          <div className="relative w-40 h-40 sm:w-44 sm:h-44 mx-auto border-4 border-black dark:border-gray-600 p-2 bg-white shadow-[4px_4px_0_0_#000]">
                            <img
                              src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=NEOSHOP-PAYMENT-${grandTotal.toFixed(2)}`}
                              alt="Scan Payment QR Code"
                              className="w-full h-full object-contain"
                            />
                          </div>

                          <div className="text-[10px] font-bold text-gray-700 dark:text-gray-300 space-y-0.5 border-t border-gray-200 dark:border-gray-800 pt-2">
                            <p className="font-black text-black dark:text-white">PAYEE: NEO-SHOP LOGISTICS CORP</p>
                            <p className="text-gray-500 dark:text-gray-400">ACCOUNT: 008-294819-201 (KHQR / SWIFT)</p>
                            <p className="text-[10px] text-purple-600 dark:text-purple-400 font-black pt-1">
                              ✓ Open mobile banking app & scan QR code to complete transfer.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: SUCCESS CONFIRMATION VIEW */}
            {checkoutStep === 'success' && completedOrder && (
              <div className="py-6 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-500 text-white border-3 border-black dark:border-white mx-auto flex items-center justify-center text-3xl shadow-[4px_4px_0_0_#000]">
                  <IoCheckmarkCircle />
                </div>

                <div className="space-y-1">
                  <h3 className="font-black text-lg sm:text-xl">ORDER PLACED SUCCESSFULLY!</h3>
                  <p className="text-xs font-bold text-gray-500 dark:text-gray-400">
                    ORDER ID: <span className="text-black dark:text-white font-black">{completedOrder.id}</span>
                  </p>
                </div>

                <div className="bg-white dark:bg-gray-800 border-2 border-black dark:border-gray-700 p-4 text-left text-xs space-y-2 font-bold shadow-[3px_3px_0_0_#000] dark:shadow-[3px_3px_0_0_#333]">
                  <p className="text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700 pb-1 font-black">RECEIPT SUMMARY</p>
                  <div className="flex justify-between">
                    <span>CUSTOMER:</span>
                    <span>{completedOrder.customer?.fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>PAYMENT METHOD:</span>
                    <span>{completedOrder.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between text-base font-black text-[#5b5fef] dark:text-purple-400 border-t border-gray-200 dark:border-gray-700 pt-2">
                    <span>TOTAL PAID:</span>
                    <span>${completedOrder.total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      onClose();
                      navigate('/shop');
                    }}
                    className="w-full bg-black dark:bg-purple-600 text-white p-3.5 font-black text-xs border-2 border-black dark:border-white shadow-[4px_4px_0_0_#000] hover:bg-[#5b5fef] transition-all cursor-pointer"
                  >
                    CONTINUE SHOPPING &rrarr;
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* STICKY DRAWER FOOTER / ORDER BREAKDOWN */}
          {checkoutStep !== 'success' && cartItems.length > 0 && (
            <div className="bg-white dark:bg-gray-950 border-t-4 border-black dark:border-gray-800 p-3.5 sm:p-4 space-y-3 shrink-0 shadow-[0_-5px_20px_rgba(0,0,0,0.1)]">
              {/* ITEMIZED RECEIPT BREAKDOWN */}
              <div className="space-y-1 text-xs font-bold">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>SUBTOTAL</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>

                {appliedPromo && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-black">
                    <span>DISCOUNT ({appliedPromo.promo.code})</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>ESTIMATED TAX ({taxRate}%)</span>
                  <span>${taxFee.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>EXPRESS SHIPPING</span>
                  <span>
                    {shippingFee === 0 ? (
                      <span className="text-emerald-600 dark:text-emerald-400 font-black">FREE</span>
                    ) : (
                      `$${shippingFee.toFixed(2)}`
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-base font-black border-t-2 border-black dark:border-gray-700 pt-2 text-[#5b5fef] dark:text-purple-400">
                  <span>GRAND TOTAL</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* ACTION BUTTON DEPENDING ON STEP */}
              {checkoutStep === 'cart' && (
                <button
                  onClick={handleProceedToAddress}
                  className="w-full bg-[#5b5fef] text-white p-3.5 font-black text-xs border-2 border-black dark:border-white shadow-[4px_4px_0_0_#000] hover:bg-black dark:hover:bg-purple-600 active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  PROCEED TO CHECKOUT <IoArrowForward size={16} />
                </button>
              )}

              {checkoutStep === 'address' && (
                <button
                  onClick={handleSaveAddressForm}
                  className="w-full bg-[#5b5fef] text-white p-3.5 font-black text-xs border-2 border-black dark:border-white shadow-[4px_4px_0_0_#000] hover:bg-black dark:hover:bg-purple-600 active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  SAVE ADDRESS & CONTINUE <IoArrowForward size={16} />
                </button>
              )}

              {checkoutStep === 'payment' && (
                <button
                  onClick={handlePlaceOrder}
                  className="w-full bg-emerald-600 text-white p-3.5 font-black text-xs border-2 border-black dark:border-white shadow-[4px_4px_0_0_#000] hover:bg-emerald-700 active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <IoShieldCheckmarkOutline size={18} /> CONFIRM & PLACE ORDER (${grandTotal.toFixed(2)})
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
