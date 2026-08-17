import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { IoSearchSharp, IoCloseSharp, IoHeartOutline, IoHeart } from 'react-icons/io5';
import { FiFilter } from 'react-icons/fi';
import { getFavourites, toggleFavourite } from '../../utils/favourites';
import { addToCart } from '../../utils/cart';
import { getProducts } from '../../utils/products';
import ItemsDetails from './ItemsDetails';


const CATEGORIES = [
  'ALL',
  'FAVOURITES',
  'SNEAKERS',
  'WATCHES',
  'BAGS',
  'JACKETS',
  'BACKPACKS',
  'SUNGLASSES',
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlSearch = searchParams.get('search') || '';
  const urlCategory = searchParams.get('category') || 'ALL';
  const urlTag = searchParams.get('tag');

  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [searchTerm, setSearchTerm] = useState(urlSearch);
  const [sortBy, setSortBy] = useState('featured');
  const [toastMessage, setToastMessage] = useState(null);
  const [productsList, setProductsList] = useState(getProducts());
  const [favourites, setFavourites] = useState(getFavourites());
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    if (urlCategory && CATEGORIES.includes(urlCategory)) {
      setSelectedCategory(urlCategory);
    }
  }, [urlCategory]);

  useEffect(() => {
    if (urlSearch) {
      setSearchTerm(urlSearch);
    }
  }, [urlSearch]);

  useEffect(() => {
    const handleUpdate = () => {
      setFavourites(getFavourites());
      setProductsList(getProducts());
    };
    window.addEventListener('favouritesUpdated', handleUpdate);
    window.addEventListener('productsUpdated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('favouritesUpdated', handleUpdate);
      window.removeEventListener('productsUpdated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    showToast(`ADDED TO CART: ${product.name}`);
  };

  const handleToggleFav = (product) => {
    const updated = toggleFavourite(product.id);
    setFavourites(updated);
    const isFavNow = updated.includes(product.id);
    showToast(
      isFavNow
        ? `SAVED TO FAVOURITES: ${product.name}`
        : `REMOVED FROM FAVOURITES: ${product.name}`
    );
  };

  const filteredProducts = productsList.filter((p) => {
    if (selectedCategory === 'FAVOURITES') {
      return favourites.includes(p.id);
    }
    if (selectedCategory !== 'ALL' && p.category !== selectedCategory) {
      return false;
    }
    if (urlTag && p.tag !== urlTag) {
      return false;
    }
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return a.id - b.id;
  });

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    searchParams.delete('tag');
    if (cat === 'ALL') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <main className="bg-white text-black px-4 sm:px-6 py-6 sm:py-8 max-w-7xl mx-auto space-y-6 sm:space-y-8 font-mono min-h-screen">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-4 sm:right-6 z-50 bg-[#5b5fef] text-white border-3 border-black p-3.5 sm:p-4 shadow-[6px_6px_0_0_#000] animate-bounce max-w-[90vw] sm:max-w-sm">
          <p className="font-bold text-xs sm:text-sm">{toastMessage}</p>
        </div>
      )}

      {/* Header Banner */}
      <section className="border-4 border-black p-5 sm:p-8 bg-[#5b5fef] text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="bg-black text-white text-[10px] sm:text-xs font-bold px-3 py-1 tracking-wider inline-block mb-2">
            CATALOG 2024.01
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">THE ARCHIVE SHOP</h1>
          <p className="text-xs sm:text-sm opacity-90 max-w-md mt-1">
            Browse precision-engineered tactical footwear, outerwear, and modular carry gear.
          </p>
        </div>
        <div className="flex flex-wrap items-center md:flex-col md:items-end gap-2">
          <span className="text-xs font-bold border-2 border-white px-3 sm:px-4 py-1.5 sm:py-2 inline-block bg-black text-white shadow-[2px_2px_0_0_#fff]">
            TOTAL ITEMS: {filteredProducts.length}
          </span>
          {favourites.length > 0 && (
            <span className="text-xs font-bold bg-red-500 text-white px-3 py-1.5 sm:py-1 border border-white shadow-[2px_2px_0_0_#fff]">
              FAVOURITES: {favourites.length}
            </span>
          )}
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="border-4 border-black p-4 bg-gray-50 flex flex-col lg:flex-row justify-between gap-4 items-stretch">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0">
          <FiFilter size={18} className="shrink-0 mr-1 text-black" />
          {CATEGORIES.map((cat) => {
            const isFavTab = cat === 'FAVOURITES';
            const count = isFavTab ? favourites.length : null;
            return (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`text-xs font-bold px-3 py-2 border-2 border-black whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedCategory === cat
                    ? 'bg-black text-white shadow-[3px_3px_0_0_#5b5fef]'
                    : isFavTab && favourites.length > 0
                    ? 'bg-red-50 text-red-600 border-red-600 hover:bg-red-100'
                    : 'bg-white text-black hover:bg-gray-200'
                }`}
              >
                {isFavTab && (
                  <IoHeart
                    size={14}
                    className={
                      selectedCategory === cat
                        ? 'text-red-400'
                        : 'text-red-500'
                    }
                  />
                )}
                {cat}
                {isFavTab && count > 0 && (
                  <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.2 rounded-full">
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex items-center border-2 border-black bg-white px-3 py-1.5 min-w-[220px]">
            <IoSearchSharp size={18} className="text-gray-500 mr-2 shrink-0" />
            <input
              type="text"
              placeholder="Filter products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs outline-none bg-transparent"
            />
            {searchTerm && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSearchParams({});
                }}
                className="text-gray-500 hover:text-black cursor-pointer"
              >
                <IoCloseSharp size={16} />
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border-2 border-black px-3 py-1.5 text-xs font-bold bg-white outline-none cursor-pointer"
          >
            <option value="featured">SORT: FEATURED</option>
            <option value="price-low">PRICE: LOW TO HIGH</option>
            <option value="price-high">PRICE: HIGH TO LOW</option>
            <option value="name">NAME: A - Z</option>
          </select>
        </div>
      </section>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="border-4 border-black p-12 text-center space-y-4 bg-gray-50">
          <h2 className="text-2xl font-black">
            {selectedCategory === 'FAVOURITES'
              ? 'NO FAVOURITES SAVED YET'
              : 'NO PRODUCTS FOUND'}
          </h2>
          <p className="text-sm text-gray-600 max-w-md mx-auto">
            {selectedCategory === 'FAVOURITES'
              ? 'Click the heart icon on any product card to save it to your favourites list!'
              : `No items matched your search criteria "${searchTerm}".`}
          </p>
          <button
            onClick={() => {
              handleCategoryChange('ALL');
              setSearchTerm('');
            }}
            className="bg-[#5b5fef] text-white font-bold text-xs px-6 py-3 border-2 border-black shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer"
          >
            BROWSE ALL PRODUCTS
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((p) => {
            const isFav = favourites.includes(p.id);
            return (
              <div
                key={p.id}
                className="border-4 border-black shadow-[6px_6px_0_0_#000] flex flex-col bg-white hover:-translate-y-1 transition-transform relative"
              >
                <div className="relative border-b-4 border-black bg-gray-100">
                  {/* Favourite Button */}
                  <button
                    onClick={() => handleToggleFav(p)}
                    aria-label={
                      isFav ? 'Remove from favourites' : 'Add to favourites'
                    }
                    className={`absolute top-2 left-2 z-10 p-2 border-2 border-black transition-transform cursor-pointer shadow-[2px_2px_0_0_#000] active:scale-90 ${
                      isFav
                        ? 'bg-red-500 text-white'
                        : 'bg-white text-black hover:bg-red-50'
                    }`}
                    title={
                      isFav ? 'Remove from favourites' : 'Add to favourites'
                    }
                  >
                    {isFav ? (
                      <IoHeart size={18} />
                    ) : (
                      <IoHeartOutline size={18} />
                    )}
                  </button>

                  {p.tag && (
                    <span className="absolute top-2 right-2 bg-black text-white text-[10px] font-bold px-2 py-1 z-10">
                      {p.tag}
                    </span>
                  )}
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-full h-48 object-cover cursor-pointer"
                    onClick={() => setSelectedProduct(p)}
                  />
                </div>

                <div className="p-4 flex flex-col gap-2 flex-1">
                  <span className="text-[10px] font-bold text-[#5b5fef] tracking-wider">
                    {p.category}
                  </span>
                  <h3
                    className="font-black text-sm tracking-wide leading-tight cursor-pointer hover:underline"
                    onClick={() => setSelectedProduct(p)}
                  >
                    {p.name}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed flex-1">
                    {p.desc}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t-2 border-black border-dashed mt-2">
                    <span className="font-black text-base">
                      ${p.price.toFixed(2)}
                    </span>
                    <button
                      onClick={() => handleAddToCart(p)}
                      className="bg-[#5b5fef] text-white text-xs font-bold px-3 py-2 border-2 border-black shadow-[3px_3px_0_0_#000] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer"
                    >
                      + ADD TO CART
                    </button>
                  </div>
                  <button
                    onClick={() => setSelectedProduct(p)}
                    className="mt-1 w-full flex items-center justify-between border-2 border-black px-3 py-1.5 text-[11px] font-bold bg-gray-50 hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    VIEW PRODUCT DETAILS
                    <span>&rarr;</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Product Details Modal */}
      <ItemsDetails
        product={selectedProduct}
        isOpen={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
        isFav={selectedProduct ? favourites.includes(selectedProduct.id) : false}
        onToggleFav={handleToggleFav}
        onAddToCart={handleAddToCart}
      />
    </main>
  );
}