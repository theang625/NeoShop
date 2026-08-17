// Favourites helper utility using localStorage and custom events

export const getFavourites = () => {
  try {
    const stored = localStorage.getItem('neoshop_favourites') || localStorage.getItem('favourites');
    return stored ? JSON.parse(stored) : [];
  } catch (err) {
    console.error('Error reading favourites:', err);
    return [];
  }
};

export const isFavourite = (productId) => {
  const favs = getFavourites();
  return favs.includes(productId);
};

export const toggleFavourite = (productId) => {
  const current = getFavourites();
  let updated;
  if (current.includes(productId)) {
    updated = current.filter((id) => id !== productId);
  } else {
    updated = [...current, productId];
  }
  localStorage.setItem('neoshop_favourites', JSON.stringify(updated));
  localStorage.setItem('favourites', JSON.stringify(updated));
  window.dispatchEvent(new Event('favouritesUpdated'));
  return updated;
};
