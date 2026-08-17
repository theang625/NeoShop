import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  IoClose,
  IoTrashOutline,
  IoCartOutline,
  IoLocationOutline,
  IoPencil,
  IoCardOutline,
  IoCashOutline,
  IoQrCodeOutline,
  IoCheckmarkCircle,
  IoArrowBack,
  IoShieldCheckmarkOutline,
} from 'react-icons/io5';
import {
  getCart,
  getCartTotal,
  updateCartQuantity,
  removeFromCart,
  clearCart,
} from '../../utils/cart';
import { getShippingAddress, saveShippingAddress, deleteShippingAddress } from '../../utils/address';

export default function CartDrawer({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState(getCart());
  const [shippingAddress, setShippingAddress] = useState(getShippingAddress());
  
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

  // Payment method: 'cod' | 'card' | 'qr'
  const [paymentMethod, setPaymentMethod] = useState('cod');
  
  // Credit card details
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: '',
  });

  // Order summary details after checkout completes
  const [completedOrder, setCompletedOrder] = useState(null);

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
      setCheckoutStep('cart');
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

  // Navigation handlers
  const handleProceedToCheckout = () => {
    if (cartItems.length === 0) return;
    const currentAddr = getShippingAddress();
    if (!currentAddr || !currentAddr.street || !currentAddr.fullName) {
      setCheckoutStep('address');
    } else {
      setCheckoutStep('payment');
    }
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();
    if (!addressForm.fullName || !addressForm.street || !addressForm.city) {
      alert('Please fill out your Full Name, Street Address, and City.');
      return;
    }
    const saved = saveShippingAddress(addressForm);
    setShippingAddress(saved);
    setCheckoutStep('payment');
  };

  const handleDeleteAddress = () => {
    if (window.confirm('Are you sure you want to delete your saved address?')) {
      deleteShippingAddress();
      setShippingAddress(null);
      setAddressForm({
        fullName: '',
        phone: '',
        street: '',
        city: '',
        postalCode: '',
      });
    }
  };

  const handleCardNumberChange = (e) => {
    let val = e.target.value.replace(/\D/g, '').slice(0, 16);
    val = val.replace(/(.{4})/g, '$1 ').trim();
    setCardDetails({ ...cardDetails, number: val });
  };

  const handleExpiryChange = (e) => {
    let val = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (val.length >= 3) {
      val = `${val.slice(0, 2)}/${val.slice(2)}`;
    }
    setCardDetails({ ...cardDetails, expiry: val });
  };

  const handleFinalPaymentSubmit = (e) => {
    e.preventDefault();

    if (paymentMethod === 'card') {
      if (!cardDetails.number || cardDetails.number.replace(/\s/g, '').length < 16) {
        alert('Please enter a valid 16-digit card number.');
        return;
      }
      if (!cardDetails.expiry || cardDetails.expiry.length < 5) {
        alert('Please enter a valid expiry date (MM/YY).');
        return;
      }
      if (!cardDetails.cvv || cardDetails.cvv.length < 3) {
        alert('Please enter a valid CVV.');
        return;
      }
    }

    const orderId = `NEO-${Math.floor(100000 + Math.random() * 900000)}`;
    const summary = {
      id: orderId,
      items: [...cartItems],
      total: total,
      address: shippingAddress || addressForm,
      paymentMethod:
        paymentMethod === 'cod'
          ? 'Cash on Delivery (COD)'
          : paymentMethod === 'card'
          ? `Credit Card (**** ${cardDetails.number.slice(-4) || '4242'})`
          : 'ABA Bank KHQR Pay',
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    setCompletedOrder(summary);
    clearCart();
    setCheckoutStep('success');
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
              {checkoutStep !== 'cart' && checkoutStep !== 'success' && (
                <button
                  onClick={() =>
                    setCheckoutStep(checkoutStep === 'payment' ? 'address' : 'cart')
                  }
                  className="p-1 hover:bg-black/20 rounded cursor-pointer mr-1"
                  title="Back"
                >
                  <IoArrowBack size={20} />
                </button>
              )}
              <IoCartOutline size={24} />
              <h2 className="text-base sm:text-xl font-black tracking-tight uppercase">
                {checkoutStep === 'cart'
                  ? 'YOUR CART'
                  : checkoutStep === 'address'
                  ? 'SHIPPING ADDRESS'
                  : checkoutStep === 'payment'
                  ? 'PAYMENT GATEWAY'
                  : 'ORDER CONFIRMED'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 border-2 border-black bg-white text-black hover:bg-red-500 hover:text-white transition-colors cursor-pointer"
              aria-label="Close cart"
            >
              <IoClose size={20} />
            </button>
          </div>

          {/* Checkout Steps Progress Bar */}
          {checkoutStep !== 'success' && cartItems.length > 0 && (
            <div className="bg-gray-100 border-b-2 border-black px-4 py-2 flex items-center justify-between text-[11px] font-bold">
              <span
                className={`cursor-pointer ${
                  checkoutStep === 'cart' ? 'text-[#5b5fef] font-black underline' : 'text-gray-500'
                }`}
                onClick={() => setCheckoutStep('cart')}
              >
                1. CART
              </span>
              <span>&rarr;</span>
              <span
                className={`cursor-pointer ${
                  checkoutStep === 'address' ? 'text-[#5b5fef] font-black underline' : 'text-gray-500'
                }`}
                onClick={() => setCheckoutStep('address')}
              >
                2. SHIPPING
              </span>
              <span>&rarr;</span>
              <span
                className={`cursor-pointer ${
                  checkoutStep === 'payment' ? 'text-[#5b5fef] font-black underline' : 'text-gray-500'
                }`}
                onClick={() => {
                  if (shippingAddress) setCheckoutStep('payment');
                }}
              >
                3. PAYMENT
              </span>
            </div>
          )}

          {/* STEP 1: CART ITEMS REVIEW */}
          {checkoutStep === 'cart' && (
            <>
              {/* Shipping Address Quick Bar */}
              {cartItems.length > 0 && (
                <div className="bg-amber-50 border-b-2 border-black p-3 text-xs flex justify-between items-center">
                  <div className="flex items-center gap-1.5 overflow-hidden">
                    <IoLocationOutline size={16} className="text-[#5b5fef] shrink-0" />
                    {shippingAddress ? (
                      <p className="truncate font-bold text-[11px]">
                        Ship to: <span className="underline">{shippingAddress.fullName}</span> ({shippingAddress.street})
                      </p>
                    ) : (
                      <p className="text-amber-800 font-bold text-[11px]">
                        ⚠️ No shipping address saved
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {shippingAddress && (
                      <button
                        onClick={handleDeleteAddress}
                        className="text-[10px] text-red-600 font-bold hover:text-red-800 flex items-center gap-0.5 cursor-pointer"
                        title="Delete Address"
                      >
                        <IoTrashOutline size={12} />
                        DELETE
                      </button>
                    )}
                    <button
                      onClick={() => setCheckoutStep('address')}
                      className="text-[10px] font-bold underline hover:text-[#5b5fef] cursor-pointer flex items-center gap-1"
                    >
                      <IoPencil size={11} />
                      {shippingAddress ? 'EDIT' : '+ ADD'}
                    </button>
                  </div>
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
                    onClick={handleProceedToCheckout}
                    className="w-full bg-[#5b5fef] text-white font-black py-3 border-3 border-black shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none active:translate-x-1 active:translate-y-1 transition-all cursor-pointer text-xs sm:text-sm uppercase"
                  >
                    PROCEED TO CHECKOUT (${total.toFixed(2)}) &rarr;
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

          {/* STEP 2: SHIPPING ADDRESS FORM */}
          {checkoutStep === 'address' && (
            <div className="p-4 sm:p-6 flex-1 overflow-y-auto space-y-4 bg-gray-50">
              <div className="border-3 border-black p-4 bg-white shadow-[4px_4px_0_0_#000]">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-2 text-[#5b5fef]">
                    <IoLocationOutline size={22} />
                    <h3 className="font-black text-sm uppercase">SHIPPING ADDRESS</h3>
                  </div>
                  {shippingAddress && (
                    <button
                      onClick={handleDeleteAddress}
                      className="text-[11px] font-bold text-red-600 hover:text-red-800 flex items-center gap-1 border border-red-200 bg-red-50 p-1 cursor-pointer"
                    >
                      <IoTrashOutline size={14} /> DELETE ADDRESS
                    </button>
                  )}
                </div>

                <form onSubmit={handleSaveAddress} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold mb-1">FULL NAME *</label>
                    <input
                      type="text"
                      placeholder="Jane Doe"
                      value={addressForm.fullName}
                      onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
                      className="w-full border-2 border-black p-2 outline-none bg-white font-mono"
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
                      className="w-full border-2 border-black p-2 outline-none bg-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold mb-1">STREET ADDRESS *</label>
                    <input
                      type="text"
                      placeholder="123 Main St, Apt 4B"
                      value={addressForm.street}
                      onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                      className="w-full border-2 border-black p-2 outline-none bg-white font-mono"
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
                        className="w-full border-2 border-black p-2 outline-none bg-white font-mono"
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
                        className="w-full border-2 border-black p-2 outline-none bg-white font-mono"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 pt-3">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('cart')}
                      className="flex-1 bg-white text-black font-bold py-2.5 border-2 border-black cursor-pointer text-xs"
                    >
                      BACK TO CART
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-[#5b5fef] text-[#ffffff] font-black py-2.5 border-2 border-black shadow-[3px_3px_0_0_#000] cursor-pointer text-xs uppercase"
                    >
                      SAVE & CONTINUE &rarr;
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* STEP 3: PAYMENT GATEWAY SELECTION */}
          {checkoutStep === 'payment' && (
            <div className="p-4 sm:p-6 flex-1 overflow-y-auto space-y-4 bg-gray-50">
              {/* Delivery Destination Summary */}
              <div className="border-2 border-black p-3 bg-white flex justify-between items-center text-xs">
                <div className="overflow-hidden">
                  <p className="text-[10px] font-bold text-gray-500">DELIVERING TO</p>
                  <p className="font-black truncate">
                    {shippingAddress?.fullName} ({shippingAddress?.street}, {shippingAddress?.city})
                  </p>
                </div>
                <button
                  onClick={() => setCheckoutStep('address')}
                  className="text-[10px] font-bold underline text-[#5b5fef] cursor-pointer shrink-0 ml-2"
                >
                  CHANGE
                </button>
              </div>

              {/* Payment Methods Selection */}
              <div className="space-y-3">
                <p className="text-xs font-black uppercase text-gray-700">SELECT PAYMENT METHOD</p>

                {/* COD Option */}
                <div
                  onClick={() => setPaymentMethod('cod')}
                  className={`border-3 border-black p-3.5 flex items-center justify-between cursor-pointer transition-all ${
                    paymentMethod === 'cod'
                      ? 'bg-emerald-50 border-emerald-600 shadow-[4px_4px_0_0_#059669]'
                      : 'bg-white hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-500 text-white rounded-full flex items-center justify-center border-2 border-black shrink-0">
                      <IoCashOutline size={22} />
                    </div>
                    <div>
                      <h4 className="font-black text-xs">CASH ON DELIVERY (COD)</h4>
                      <p className="text-[10px] text-gray-600 font-bold">Pay in cash when order arrives</p>
                    </div>
                  </div>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="w-4 h-4 accent-emerald-600 cursor-pointer"
                  />
                </div>

                {/* Credit Card Option */}
                <div
                  onClick={() => setPaymentMethod('card')}
                  className={`border-3 border-black p-3.5 flex items-center justify-between cursor-pointer transition-all ${
                    paymentMethod === 'card'
                      ? 'bg-indigo-50 border-[#5b5fef] shadow-[4px_4px_0_0_#5b5fef]'
                      : 'bg-white hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#5b5fef] text-white rounded-full flex items-center justify-center border-2 border-black shrink-0">
                      <IoCardOutline size={22} />
                    </div>
                    <div>
                      <h4 className="font-black text-xs">CREDIT / DEBIT CARD</h4>
                      <p className="text-[10px] text-gray-600 font-bold">Visa, Mastercard, AMEX</p>
                    </div>
                  </div>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="w-4 h-4 accent-[#5b5fef] cursor-pointer"
                  />
                </div>

                {/* Bank QR Option */}
                <div
                  onClick={() => setPaymentMethod('qr')}
                  className={`border-3 border-black p-3.5 flex items-center justify-between cursor-pointer transition-all ${
                    paymentMethod === 'qr'
                      ? 'bg-amber-50 border-amber-600 shadow-[4px_4px_0_0_#d97706]'
                      : 'bg-white hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-500 text-white rounded-full flex items-center justify-center border-2 border-black shrink-0">
                      <IoQrCodeOutline size={22} />
                    </div>
                    <div>
                      <h4 className="font-black text-xs">BANK TRANSFER / KHQR</h4>
                      <p className="text-[10px] text-gray-600 font-bold">Instant mobile app QR scan</p>
                    </div>
                  </div>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'qr'}
                    onChange={() => setPaymentMethod('qr')}
                    className="w-4 h-4 accent-amber-600 cursor-pointer"
                  />
                </div>
              </div>

              {/* Dynamic Payment Method Form */}
              <form onSubmit={handleFinalPaymentSubmit} className="space-y-4 pt-2">
                {paymentMethod === 'card' && (
                  <div className="border-3 border-black p-4 bg-white shadow-[4px_4px_0_0_#000] space-y-3">
                    {/* Visual Card Preview */}
                    <div className="bg-gradient-to-tr from-gray-900 via-black to-slate-800 text-white p-4 border-2 border-black shadow-[4px_4px_0_0_#5b5fef] space-y-3 font-mono">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-black tracking-widest text-[#5b5fef]">NEO-CARD</span>
                        <IoCardOutline size={24} />
                      </div>
                      <p className="text-base font-black tracking-wider py-1">
                        {cardDetails.number || '•••• •••• •••• ••••'}
                      </p>
                      <div className="flex justify-between items-end text-[10px]">
                        <div>
                          <p className="opacity-60 text-[8px]">CARD HOLDER</p>
                          <p className="font-bold uppercase">{cardDetails.name || 'YOUR NAME'}</p>
                        </div>
                        <div>
                          <p className="opacity-60 text-[8px]">EXPIRES</p>
                          <p className="font-bold">{cardDetails.expiry || 'MM/YY'}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs pt-1">
                      <div>
                        <label className="block text-[10px] font-bold mb-1">CARD NUMBER *</label>
                        <input
                          type="text"
                          placeholder="4242 4242 4242 4242"
                          value={cardDetails.number}
                          onChange={handleCardNumberChange}
                          className="w-full border-2 border-black p-2 outline-none font-mono text-xs"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold mb-1">CARDHOLDER NAME *</label>
                        <input
                          type="text"
                          placeholder="JANE DOE"
                          value={cardDetails.name}
                          onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                          className="w-full border-2 border-black p-2 outline-none font-mono text-xs uppercase"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold mb-1">EXPIRY DATE *</label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            value={cardDetails.expiry}
                            onChange={handleExpiryChange}
                            className="w-full border-2 border-black p-2 outline-none font-mono text-xs"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold mb-1">CVV / CVC *</label>
                          <input
                            type="password"
                            maxLength={4}
                            placeholder="123"
                            value={cardDetails.cvv}
                            onChange={(e) =>
                              setCardDetails({ ...cardDetails, cvv: e.target.value.replace(/\D/g, '') })
                            }
                            className="w-full border-2 border-black p-2 outline-none font-mono text-xs"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'qr' && (
                  <div className="border-3 border-black p-4 bg-white shadow-[4px_4px_0_0_#000] text-center space-y-3">
                    <span className="bg-amber-100 text-amber-900 border border-amber-400 font-bold text-[10px] px-3 py-1 inline-block">
                      SCAN QR TO PAY WITH YOUR BANK APP
                    </span>
                    <div className="w-44 h-44 bg-white border-3 border-black mx-auto p-2 flex flex-col items-center justify-center shadow-[4px_4px_0_0_#000]">
                      {/* Stylized KHQR Display */}
                      <div className="w-full h-full border-2 border-dashed border-black bg-gray-50 flex flex-col items-center justify-center p-2">
                        <IoQrCodeOutline size={96} className="text-black" />
                        <span className="text-[9px] font-black text-[#5b5fef] mt-1">KHQR / ABA PAY</span>
                      </div>
                    </div>
                    <div className="text-xs font-bold space-y-0.5">
                      <p>ACCOUNT NAME: <span className="font-black text-[#5b5fef]">NEO-SHOP ARCHIVE</span></p>
                      <p>ACCOUNT NO: <span className="font-black">000 123 456</span></p>
                      <p className="text-[11px] text-gray-500 pt-1">Total Due: <span className="font-black text-black">${total.toFixed(2)}</span></p>
                    </div>
                  </div>
                )}

                {paymentMethod === 'cod' && (
                  <div className="border-3 border-black p-4 bg-emerald-50 shadow-[4px_4px_0_0_#059669] space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-emerald-900 font-black">
                      <IoShieldCheckmarkOutline size={20} />
                      <span>CASH ON DELIVERY GUARANTEE</span>
                    </div>
                    <p className="text-emerald-800 leading-relaxed text-[11px] font-bold">
                      Pay in cash directly to our courier when your package is handed to you. No advance payment required!
                    </p>
                  </div>
                )}

                {/* Final Confirm Button */}
                <button
                  type="submit"
                  className="w-full bg-[#5b5fef] text-white font-black py-3.5 border-3 border-black shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none active:translate-x-1 active:translate-y-1 transition-all cursor-pointer text-sm uppercase tracking-wide"
                >
                  CONFIRM & PAY (${total.toFixed(2)}) &rarr;
                </button>
              </form>
            </div>
          )}

          {/* STEP 4: ORDER SUCCESS VIEW */}
          {checkoutStep === 'success' && completedOrder && (
            <div className="p-6 flex-1 overflow-y-auto flex flex-col items-center justify-center text-center space-y-4 bg-emerald-50">
              <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center border-3 border-black shadow-[4px_4px_0_0_#000]">
                <IoCheckmarkCircle size={40} />
              </div>

              <div>
                <span className="bg-emerald-600 text-white text-[10px] font-black px-2.5 py-1 border border-black uppercase tracking-wider">
                  ORDER PLACED SUCCESSFULLY
                </span>
                <h3 className="text-xl font-black text-black mt-2">
                  THANK YOU FOR YOUR ORDER!
                </h3>
                <p className="text-xs font-bold text-gray-600 mt-1">
                  ORDER ID: <span className="font-mono font-black text-[#5b5fef]">{completedOrder.id}</span>
                </p>
              </div>

              <div className="w-full border-3 border-black bg-white p-4 text-left text-xs space-y-2 shadow-[4px_4px_0_0_#000]">
                <div className="border-b border-gray-300 pb-2">
                  <p className="text-[10px] text-gray-500 font-bold">SHIPPING ADDRESS</p>
                  <p className="font-black">{completedOrder.address.fullName}</p>
                  <p className="text-gray-700">{completedOrder.address.street}, {completedOrder.address.city}</p>
                </div>
                <div className="border-b border-gray-300 pb-2">
                  <p className="text-[10px] text-gray-500 font-bold">PAYMENT METHOD</p>
                  <p className="font-black text-[#5b5fef]">{completedOrder.paymentMethod}</p>
                </div>
                <div className="flex justify-between pt-1 font-black text-sm">
                  <span>TOTAL PAID</span>
                  <span>${completedOrder.total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  onClose();
                  navigate('/shop');
                }}
                className="w-full bg-[#5b5fef] text-white font-black py-3 border-3 border-black shadow-[4px_4px_0_0_#000] cursor-pointer text-xs uppercase"
              >
                CONTINUE SHOPPING &rarr;
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
