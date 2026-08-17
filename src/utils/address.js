// Address management helper utility

export const getShippingAddress = () => {
  try {
    const stored = localStorage.getItem('neoshop_address');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed && (parsed.street || parsed.fullName)) return parsed;
    }

    const userStr = localStorage.getItem('user');
    if (userStr) {
      const user = JSON.parse(userStr);
      if (user.address && (user.address.street || user.address.fullName)) {
        return user.address;
      }
    }
    return null;
  } catch (err) {
    console.error('Error reading address:', err);
    return null;
  }
};

export const saveShippingAddress = (addressData) => {
  try {
    localStorage.setItem('neoshop_address', JSON.stringify(addressData));

    const userStr = localStorage.getItem('user');
    if (userStr) {
      const user = JSON.parse(userStr);
      user.address = addressData;
      localStorage.setItem('user', JSON.stringify(user));
    }

    window.dispatchEvent(new Event('addressUpdated'));
    return addressData;
  } catch (err) {
    console.error('Error saving address:', err);
    return null;
  }
};

export const deleteShippingAddress = () => {
  try {
    localStorage.removeItem('neoshop_address');

    const userStr = localStorage.getItem('user');
    if (userStr) {
      const user = JSON.parse(userStr);
      delete user.address;
      localStorage.setItem('user', JSON.stringify(user));
    }

    window.dispatchEvent(new Event('addressUpdated'));
    return true;
  } catch (err) {
    console.error('Error deleting address:', err);
    return false;
  }
};
