// Product management utility using localStorage and custom events

const INITIAL_PRODUCTS = [
  {
    id: 1,
    category: 'SNEAKERS',
    name: 'SNEAKERS A-01 VELOCITY',
    price: 280.0,
    tag: 'NEW',
    desc: 'Engineered sole with structural TPU cage for maximum performance & street stability.',
    img: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80',
    stock: 25,
    status: 'Active',
  },
  {
    id: 2,
    category: 'WATCHES',
    name: 'CHRONO-V MATTE WATCH',
    price: 550.0,
    tag: 'LIMITED',
    desc: 'Forged steel case with sapphire crystal, precision movement and purple accents.',
    img: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&q=80',
    stock: 12,
    status: 'Active',
  },
  {
    id: 3,
    category: 'BAGS',
    name: 'MODULAR CARRY-ALL BAG',
    price: 190.0,
    tag: null,
    desc: '1000D Cordura ballistic fabric with laser-cut MOLLE webbing and weatherproofing.',
    img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
    stock: 40,
    status: 'Active',
  },
  {
    id: 4,
    category: 'JACKETS',
    name: 'STORM-RUNNER SHELL',
    price: 340.0,
    tag: 'NEW',
    desc: 'Waterproof ripstop nylon shell with sealed magnetic seam vents.',
    img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
    stock: 18,
    status: 'Active',
  },
  {
    id: 5,
    category: 'BACKPACKS',
    name: 'CARGO-X DAYPACK',
    price: 210.0,
    tag: null,
    desc: 'Hard-shell base panel with modular MOLLE straps and dedicated 16-inch laptop compartment.',
    img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
    stock: 30,
    status: 'Active',
  },
  {
    id: 6,
    category: 'SUNGLASSES',
    name: 'OPTIC-9 CNC SHADES',
    price: 120.0,
    tag: 'LIMITED',
    desc: 'CNC-milled matte aluminum arms with polarized smoke-tint anti-reflective lenses.',
    img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
    stock: 15,
    status: 'Active',
  },
  {
    id: 7,
    category: 'SNEAKERS',
    name: 'NEO RETRO HIGH-TOP',
    price: 310.0,
    tag: 'HOT',
    desc: 'Retro-futuristic high-top with shock-absorbing honeycomb air cushion sole.',
    img: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&q=80',
    stock: 22,
    status: 'Active',
  },
  {
    id: 8,
    category: 'JACKETS',
    name: 'CYBER TRENCH COAT',
    price: 420.0,
    tag: 'LIMITED',
    desc: 'Heavyweight matte black canvas trench coat with tactical buckle harness.',
    img: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=600&q=80',
    stock: 8,
    status: 'Active',
  },
];

export const getProducts = () => {
  try {
    const stored = localStorage.getItem('neoshop_products');
    if (!stored) {
      localStorage.setItem('neoshop_products', JSON.stringify(INITIAL_PRODUCTS));
      return INITIAL_PRODUCTS;
    }
    return JSON.parse(stored);
  } catch (err) {
    console.error('Error reading products:', err);
    return INITIAL_PRODUCTS;
  }
};

export const saveProducts = (products) => {
  try {
    localStorage.setItem('neoshop_products', JSON.stringify(products));
    window.dispatchEvent(new Event('productsUpdated'));
  } catch (err) {
    console.error('Error saving products:', err);
  }
};

export const addProduct = (productData) => {
  const products = getProducts();
  const newId = products.length > 0 ? Math.max(...products.map((p) => Number(p.id) || 0)) + 1 : 1;
  const newProduct = {
    id: newId,
    category: productData.category || 'GENERAL',
    name: productData.name || 'NEW ITEM',
    price: parseFloat(productData.price) || 0.0,
    tag: productData.tag || null,
    desc: productData.desc || '',
    img: productData.img || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    stock: parseInt(productData.stock, 10) || 10,
    status: productData.status || 'Active',
  };
  products.unshift(newProduct);
  saveProducts(products);
  return newProduct;
};

export const updateProduct = (id, updatedFields) => {
  const products = getProducts();
  const updatedProducts = products.map((p) => {
    if (p.id === id || String(p.id) === String(id)) {
      return {
        ...p,
        ...updatedFields,
        price: updatedFields.price !== undefined ? parseFloat(updatedFields.price) : p.price,
        stock: updatedFields.stock !== undefined ? parseInt(updatedFields.stock, 10) : p.stock,
      };
    }
    return p;
  });
  saveProducts(updatedProducts);
  return updatedProducts;
};

export const deleteProduct = (id) => {
  const products = getProducts();
  const filtered = products.filter((p) => p.id !== id && String(p.id) !== String(id));
  saveProducts(filtered);
  return filtered;
};

export const resetProductsToDefault = () => {
  saveProducts(INITIAL_PRODUCTS);
  return INITIAL_PRODUCTS;
};
