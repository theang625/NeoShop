// Orders management utility using localStorage and custom events

const INITIAL_ORDERS = [
  {
    id: 'ORD-9482',
    date: '2026-08-16 14:32',
    customer: {
      fullName: 'Alex Vance',
      email: 'alex.vance@neo.io',
      phone: '+1 555 0192',
      address: '104 Tech Boulevard, Sector 7',
      city: 'Neo Tokyo',
      postalCode: '90210',
    },
    items: [
      { id: 1, name: 'SNEAKERS A-01 VELOCITY', price: 280.0, quantity: 1, category: 'SNEAKERS' },
      { id: 6, name: 'OPTIC-9 CNC SHADES', price: 120.0, quantity: 1, category: 'SUNGLASSES' },
    ],
    paymentMethod: 'Credit Card (**** 4821)',
    subtotal: 400.0,
    discount: 40.0,
    tax: 32.4,
    shipping: 0.0,
    total: 392.4,
    status: 'Shipped',
  },
  {
    id: 'ORD-8319',
    date: '2026-08-15 09:15',
    customer: {
      fullName: 'Elena Rostova',
      email: 'elena@cybermail.net',
      phone: '+1 555 0381',
      address: '42 Cybernetics Way',
      city: 'New York',
      postalCode: '10001',
    },
    items: [
      { id: 2, name: 'CHRONO-V MATTE WATCH', price: 550.0, quantity: 1, category: 'WATCHES' },
    ],
    paymentMethod: 'Cash on Delivery',
    subtotal: 550.0,
    discount: 0.0,
    tax: 44.5,
    shipping: 15.0,
    total: 609.5,
    status: 'Processing',
  },
  {
    id: 'ORD-7201',
    date: '2026-08-14 18:45',
    customer: {
      fullName: 'Marcus Sterling',
      email: 'marcus@matrix.org',
      phone: '+1 555 9920',
      address: '88 Neon Avenue, Suite 4B',
      city: 'San Francisco',
      postalCode: '94107',
    },
    items: [
      { id: 4, name: 'STORM-RUNNER SHELL', price: 340.0, quantity: 1, category: 'JACKETS' },
      { id: 5, name: 'CARGO-X DAYPACK', price: 210.0, quantity: 1, category: 'BACKPACKS' },
    ],
    paymentMethod: 'CyberPay QR',
    subtotal: 550.0,
    discount: 55.0,
    tax: 44.55,
    shipping: 0.0,
    total: 539.55,
    status: 'Delivered',
  },
];

export const getOrders = () => {
  try {
    const stored = localStorage.getItem('neoshop_orders');
    if (!stored) {
      localStorage.setItem('neoshop_orders', JSON.stringify(INITIAL_ORDERS));
      return INITIAL_ORDERS;
    }
    return JSON.parse(stored);
  } catch (err) {
    console.error('Error reading orders:', err);
    return INITIAL_ORDERS;
  }
};

export const saveOrders = (orders) => {
  try {
    localStorage.setItem('neoshop_orders', JSON.stringify(orders));
    window.dispatchEvent(new Event('ordersUpdated'));
  } catch (err) {
    console.error('Error saving orders:', err);
  }
};

export const createOrder = (orderData) => {
  const orders = getOrders();
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const now = new Date();
  const dateStr = now.toISOString().replace('T', ' ').substring(0, 16);

  const newOrder = {
    id: `ORD-${randomNum}`,
    date: dateStr,
    customer: orderData.customer || {
      fullName: 'Guest Customer',
      email: 'guest@neoshop.io',
      phone: 'N/A',
      address: 'Standard Delivery',
      city: 'N/A',
      postalCode: '00000',
    },
    items: orderData.items || [],
    paymentMethod: orderData.paymentMethod || 'Cash on Delivery',
    subtotal: orderData.subtotal || 0,
    discount: orderData.discount || 0,
    tax: orderData.tax || 0,
    shipping: orderData.shipping || 0,
    total: orderData.total || 0,
    status: 'Processing',
  };

  orders.unshift(newOrder);
  saveOrders(orders);
  return newOrder;
};

export const updateOrderStatus = (orderId, status) => {
  const orders = getOrders();
  const updated = orders.map((o) => (o.id === orderId ? { ...o, status } : o));
  saveOrders(updated);
  return updated;
};

export const deleteOrder = (orderId) => {
  const orders = getOrders();
  const filtered = orders.filter((o) => o.id !== orderId);
  saveOrders(filtered);
  return filtered;
};
