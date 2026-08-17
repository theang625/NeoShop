// Cart helper utility using localStorage and custom events

export const getCart = () => {
  try {
    const stored = localStorage.getItem('neoshop_cart');
    return stored ? JSON.parse(stored) : [];
  } catch (err) {
    console.error('Error reading cart:', err);
    return [];
  }
};

export const getCartCount = () => {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.quantity || 1), 0);
};

export const getCartTotal = () => {
  const cart = getCart();
  return cart.reduce((total, item) => {
    const priceNum =
      typeof item.price === 'number'
        ? item.price
        : parseFloat(String(item.price).replace(/[^0-9.]/g, '')) || 0;
    return total + priceNum * (item.quantity || 1);
  }, 0);
};

export const addToCart = (product, quantity = 1) => {
  const cart = getCart();
  const prodId = product.id !== undefined ? product.id : product.name;
  const existingIndex = cart.findIndex(
    (item) => (item.id !== undefined ? item.id === prodId : item.name === prodId)
  );

  if (existingIndex > -1) {
    cart[existingIndex].quantity = (cart[existingIndex].quantity || 1) + quantity;
  } else {
    cart.push({
      ...product,
      quantity,
    });
  }

  localStorage.setItem('neoshop_cart', JSON.stringify(cart));
  window.dispatchEvent(new Event('cartUpdated'));
  return cart;
};

export const updateCartQuantity = (productId, quantity) => {
  let cart = getCart();
  if (quantity <= 0) {
    cart = cart.filter(
      (item) => (item.id !== undefined ? item.id !== productId : item.name !== productId)
    );
  } else {
    cart = cart.map((item) => {
      if ((item.id !== undefined && item.id === productId) || item.name === productId) {
        return { ...item, quantity };
      }
      return item;
    });
  }

  localStorage.setItem('neoshop_cart', JSON.stringify(cart));
  window.dispatchEvent(new Event('cartUpdated'));
  return cart;
};

export const removeFromCart = (productId) => {
  return updateCartQuantity(productId, 0);
};

export const clearCart = () => {
  localStorage.setItem('neoshop_cart', JSON.stringify([]));
  window.dispatchEvent(new Event('cartUpdated'));
  return [];
};
