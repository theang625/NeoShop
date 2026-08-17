// Promo codes & discount management utility

const INITIAL_PROMOS = [
  {
    code: 'NEO10',
    type: 'percentage', // 'percentage' | 'fixed' | 'shipping'
    value: 10, // 10% off
    minSpend: 0,
    description: '10% OFF any order',
    status: 'Active',
  },
  {
    code: 'CYBER20',
    type: 'fixed',
    value: 20, // $20 off
    minSpend: 100,
    description: '$20 OFF orders over $100',
    status: 'Active',
  },
  {
    code: 'FREESHIP',
    type: 'shipping',
    value: 100, // 100% off shipping fee
    minSpend: 0,
    description: 'Free Express Shipping',
    status: 'Active',
  },
  {
    code: 'NEOPRO50',
    type: 'percentage',
    value: 20,
    minSpend: 300,
    description: '20% OFF orders over $300',
    status: 'Active',
  },
];

export const getPromos = () => {
  try {
    const stored = localStorage.getItem('neoshop_promos');
    if (!stored) {
      localStorage.setItem('neoshop_promos', JSON.stringify(INITIAL_PROMOS));
      return INITIAL_PROMOS;
    }
    return JSON.parse(stored);
  } catch (err) {
    console.error('Error reading promos:', err);
    return INITIAL_PROMOS;
  }
};

export const savePromos = (promos) => {
  try {
    localStorage.setItem('neoshop_promos', JSON.stringify(promos));
    window.dispatchEvent(new Event('promosUpdated'));
  } catch (err) {
    console.error('Error saving promos:', err);
  }
};

export const validatePromo = (code, subtotal = 0) => {
  if (!code) return { valid: false, message: 'Please enter a promo code.' };
  const promos = getPromos();
  const found = promos.find(
    (p) => p.code.toUpperCase() === code.trim().toUpperCase() && p.status === 'Active'
  );

  if (!found) {
    return { valid: false, message: 'Invalid or expired code.' };
  }

  if (subtotal < found.minSpend) {
    return {
      valid: false,
      message: `Minimum spend of $${found.minSpend} required for code ${found.code}.`,
    };
  }

  let discountAmount = 0;
  if (found.type === 'percentage') {
    discountAmount = (subtotal * found.value) / 100;
  } else if (found.type === 'fixed') {
    discountAmount = found.value;
  } else if (found.type === 'shipping') {
    discountAmount = 15.0; // standard shipping fee refund
  }

  return {
    valid: true,
    promo: found,
    discountAmount: Math.min(discountAmount, subtotal),
    message: `Code applied: ${found.description}`,
  };
};

export const addPromo = (promoData) => {
  const promos = getPromos();
  const codeUpper = promoData.code.trim().toUpperCase();
  const existingIndex = promos.findIndex((p) => p.code === codeUpper);

  const newPromo = {
    code: codeUpper,
    type: promoData.type || 'percentage',
    value: parseFloat(promoData.value) || 10,
    minSpend: parseFloat(promoData.minSpend) || 0,
    description: promoData.description || 'Special Discount',
    status: promoData.status || 'Active',
  };

  if (existingIndex > -1) {
    promos[existingIndex] = newPromo;
  } else {
    promos.unshift(newPromo);
  }

  savePromos(promos);
  return newPromo;
};

export const deletePromo = (code) => {
  const promos = getPromos();
  const filtered = promos.filter((p) => p.code !== code.toUpperCase());
  savePromos(filtered);
  return filtered;
};
