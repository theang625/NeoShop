import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AccountModal from './AccountModal';
import CartDrawer from './CartDrawer';
import { FiMenu } from 'react-icons/fi';
import {
  IoCloseSharp,
  IoPersonOutline,
  IoSearchSharp,
  IoHeartOutline,
  IoHeart,
  IoShieldCheckmarkOutline,
  IoSunnyOutline,
  IoMoonOutline,
} from 'react-icons/io5';
import { AiOutlineQuestionCircle } from 'react-icons/ai';
import { GoArrowRight } from 'react-icons/go';
import { IoMdPaper } from 'react-icons/io';
import { MdOutlineShoppingCart, MdLogout } from 'react-icons/md';
import { getFavourites } from '../../utils/favourites';
import { getCartCount } from '../../utils/cart';
import { getProducts } from '../../utils/products';
import { getSettings } from '../../utils/settings';
import { getTheme, toggleTheme } from '../../utils/theme';

const Navbar = () => {
  const blue = '#5b5fef';
  const mono = `'JetBrains Mono', 'Courier New', monospace`;

  const styles = {
    font: {
      fontFamily: mono,
    },
  };

  const navigate = useNavigate();
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [favouritesCount, setFavouritesCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [currentUser, setCurrentUser] = useState(null);
  const [allProducts, setAllProducts] = useState(getProducts());
  const [settings, setSettings] = useState(getSettings());
  const [currentTheme, setCurrentThemeState] = useState(getTheme());
  const searchContainerRef = useRef(null);

  const syncAllState = () => {
    const favs = getFavourites();
    setFavouritesCount(favs.length);
    setCartCount(getCartCount());
    setAllProducts(getProducts());
    setSettings(getSettings());
    setCurrentThemeState(getTheme());
    try {
      const u = localStorage.getItem('user');
      setCurrentUser(u ? JSON.parse(u) : null);
    } catch {
      setCurrentUser(null);
    }
  };

  useEffect(() => {
    syncAllState();
    window.addEventListener('favouritesUpdated', syncAllState);
    window.addEventListener('cartUpdated', syncAllState);
    window.addEventListener('productsUpdated', syncAllState);
    window.addEventListener('settingsUpdated', syncAllState);
    window.addEventListener('themeUpdated', syncAllState);
    window.addEventListener('storage', syncAllState);

    const handleClickOutside = (e) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setShowSearchResults(false);
        setMobileSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('favouritesUpdated', syncAllState);
      window.removeEventListener('cartUpdated', syncAllState);
      window.removeEventListener('productsUpdated', syncAllState);
      window.removeEventListener('settingsUpdated', syncAllState);
      window.removeEventListener('themeUpdated', syncAllState);
      window.removeEventListener('storage', syncAllState);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleAccountClick = () => {
    setShowAccountModal(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setCurrentUser(null);
    setShowAccountModal(false);
    setSidebarOpen(false);
    navigate('/');
  };

  const handleToggleTheme = () => {
    const next = toggleTheme();
    setCurrentThemeState(next);
  };

  const handleSearchSubmit = (term = searchQuery) => {
    if (term.trim()) {
      navigate(`/shop?search=${encodeURIComponent(term.trim())}`);
      setSidebarOpen(false);
      setShowSearchResults(false);
      setMobileSearchOpen(false);
    }
  };

  const searchResults = searchQuery.trim()
    ? allProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="bg-gray-100 dark:bg-gray-900 text-black dark:text-white relative font-mono transition-colors">
      {/* Top Announcement Bar */}
      {settings.announcement && (
        <div className="bg-black dark:bg-gray-950 text-white text-[10px] sm:text-xs font-bold py-1.5 px-4 text-center border-b border-gray-800 tracking-wider truncate">
          {settings.announcement}
        </div>
      )}

      {/* Sidebar Backdrop Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 z-50 bg-white dark:bg-black text-black dark:text-white w-80 max-w-[85vw] h-screen shadow-2xl duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } transition-transform flex flex-col border-r-4 border-black dark:border-gray-800`}
      >
        <div
          className="flex justify-between items-center p-4 border-b-2 border-black dark:border-gray-800"
          style={styles.font}
        >
          <Link
            to="/"
            onClick={() => setSidebarOpen(false)}
            className="text-xl sm:text-2xl font-black tracking-tight"
          >
            NEO-SHOP
          </Link>
          <button
            className="text-xl p-1.5 border-2 border-black dark:border-white transition-all duration-100 ease-in-out hover:bg-red-100 dark:hover:bg-red-950 hover:text-red-500 cursor-pointer"
            onClick={() => setSidebarOpen(false)}
          >
            <IoCloseSharp size={20} />
          </button>
        </div>

        {/* Sidebar Content */}
        <div className="p-4 flex flex-col space-y-4 flex-1 overflow-y-auto">
          {/* THEME SWITCHER BUTTON IN SIDEBAR */}
          <div className="bg-gray-100 dark:bg-gray-900 border-2 border-black dark:border-gray-700 p-3 shadow-[3px_3px_0_0_#000] dark:shadow-[3px_3px_0_0_#333]">
            <div className="flex justify-between items-center text-xs font-black mb-2">
              <span>COLOR THEME</span>
              <span className="bg-[#5b5fef] text-white px-2 py-0.5 text-[9px] font-black uppercase">
                {currentTheme} MODE
              </span>
            </div>
            <button
              onClick={handleToggleTheme}
              className="w-full bg-white dark:bg-black text-black dark:text-white p-2.5 border-2 border-black dark:border-white font-black text-xs flex items-center justify-center gap-2 hover:bg-[#5b5fef] hover:text-white dark:hover:bg-[#5b5fef] transition-colors cursor-pointer"
            >
              {currentTheme === 'dark' ? (
                <>
                  <IoSunnyOutline size={18} className="text-yellow-400" /> SWITCH TO LIGHT MODE
                </>
              ) : (
                <>
                  <IoMoonOutline size={18} className="text-purple-600" /> SWITCH TO DARK MODE
                </>
              )}
            </button>
          </div>

          <ul className="flex flex-col space-y-2" style={styles.font}>
            <Link
              to="/shop"
              onClick={() => setSidebarOpen(false)}
              className="group flex border-2 border-black dark:border-gray-700 justify-between items-center p-3 transition-all duration-300 hover:border-[#5b5fef] hover:bg-gray-100 dark:hover:bg-gray-900 cursor-pointer"
            >
              <li className="text-sm sm:text-base font-bold group-hover:text-[#5b5fef]">
                SHOP ALL
              </li>
              <GoArrowRight size={18} className="text-black dark:text-white group-hover:text-[#5b5fef]" />
            </Link>

            <Link
              to="/shop?tag=NEW"
              onClick={() => setSidebarOpen(false)}
              className="group flex border-2 border-black dark:border-gray-700 justify-between items-center p-3 transition-all duration-300 hover:border-[#5b5fef] hover:bg-gray-100 dark:hover:bg-gray-900 cursor-pointer"
            >
              <li className="text-sm sm:text-base font-bold group-hover:text-[#5b5fef]">
                NEW DROPS
              </li>
              <GoArrowRight size={18} className="text-black dark:text-white group-hover:text-[#5b5fef]" />
            </Link>

            <Link
              to="/shop?category=FAVOURITES"
              onClick={() => setSidebarOpen(false)}
              className="group flex border-2 border-black dark:border-gray-700 justify-between items-center p-3 transition-all duration-300 hover:border-[#5b5fef] hover:bg-gray-100 dark:hover:bg-gray-900 cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <li className="text-sm sm:text-base font-bold group-hover:text-[#5b5fef]">
                  FAVOURITES
                </li>
                {favouritesCount > 0 && (
                  <span className="bg-red-500 text-white text-xs font-black px-2 py-0.5 border border-black rounded-full">
                    {favouritesCount}
                  </span>
                )}
              </div>
              <GoArrowRight size={18} className="text-black dark:text-white group-hover:text-[#5b5fef]" />
            </Link>

            <Link
              to="/about"
              onClick={() => setSidebarOpen(false)}
              className="group flex border-2 border-black dark:border-gray-700 justify-between items-center p-3 transition-all duration-300 hover:border-[#5b5fef] hover:bg-gray-100 dark:hover:bg-gray-900 cursor-pointer"
            >
              <li className="text-sm sm:text-base font-bold group-hover:text-[#5b5fef]">
                ABOUT US
              </li>
              <GoArrowRight size={18} className="text-black dark:text-white group-hover:text-[#5b5fef]" />
            </Link>

            {currentUser?.role === 'ADMIN' && (
              <Link
                to="/admin"
                onClick={() => setSidebarOpen(false)}
                className="group flex border-2 border-black bg-black dark:bg-purple-950 text-white justify-between items-center p-3 transition-all duration-300 hover:bg-[#5b5fef] cursor-pointer"
              >
                <li className="text-sm sm:text-base font-black flex items-center gap-2">
                  <IoShieldCheckmarkOutline /> ADMIN DASHBOARD
                </li>
                <GoArrowRight size={18} className="text-white" />
              </Link>
            )}
          </ul>

          <div className="pt-2">
            <div className="border-t-2 border-dashed border-black dark:border-gray-700 mb-4"></div>
            <ul className="flex flex-col gap-3" style={styles.font}>
              <li
                onClick={() => {
                  setSidebarOpen(false);
                  handleAccountClick();
                }}
                className="flex items-center gap-2 text-sm font-bold cursor-pointer hover:text-[#5b5fef] transition-colors"
              >
                <IoPersonOutline size={18} />
                ACCOUNT {currentUser ? `(${currentUser.firstName || 'LOGGED IN'})` : ''}
              </li>
              <li
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-2 text-sm font-bold cursor-pointer hover:text-[#5b5fef] transition-colors"
              >
                <IoMdPaper size={18} />
                ORDERS
              </li>
              <li
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-2 text-sm font-bold cursor-pointer hover:text-[#5b5fef] transition-colors"
              >
                <AiOutlineQuestionCircle size={18} />
                SUPPORT
              </li>
            </ul>
          </div>

          {currentUser && (
            <div className="mt-auto pt-4">
              <button
                onClick={handleLogout}
                className="w-full bg-red-600 text-white p-3 font-bold text-sm border-2 border-black flex items-center justify-center gap-2 transition-all hover:bg-red-700 active:scale-95 cursor-pointer"
                style={styles.font}
              >
                LOGOUT
                <MdLogout size={18} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Header Bar */}
      <main className="border-b-2 border-gray-600 dark:border-gray-800 bg-gray-100 dark:bg-black">
        <header className="flex justify-between items-center p-3 sm:p-4 max-w-7xl mx-auto gap-2">
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button
              className="lg:hidden p-1.5 sm:p-2 border-2 border-black dark:border-white transition-all duration-300 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:scale-90 cursor-pointer bg-white dark:bg-black"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open Menu"
            >
              <FiMenu className="text-lg sm:text-xl font-bold" />
            </button>

            <Link
              to="/"
              className="font-black text-xl sm:text-2xl md:text-3xl tracking-tight shrink-0"
              style={styles.font}
            >
              NEO-SHOP
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center p-2 gap-6" style={styles.font}>
            <li className="relative text-sm font-bold cursor-pointer group hover:text-[#5b5fef]">
              <Link to="/shop">SHOP ALL</Link>
              <span
                className="absolute left-1/2 -bottom-1 w-0 h-0.5 transition-all duration-300 ease-in-out group-hover:w-full group-hover:left-0"
                style={{ backgroundColor: blue }}
              ></span>
            </li>
            <li className="relative text-sm font-bold cursor-pointer group hover:text-[#5b5fef]">
              <Link to="/shop?tag=NEW">NEW DROPS</Link>
              <span
                className="absolute left-1/2 -bottom-1 w-0 h-0.5 transition-all duration-300 ease-in-out group-hover:w-full group-hover:left-0"
                style={{ backgroundColor: blue }}
              ></span>
            </li>
            <li className="relative text-sm font-bold cursor-pointer group hover:text-[#5b5fef]">
              <Link to="/about">ABOUT</Link>
              <span
                className="absolute left-1/2 -bottom-1 w-0 h-0.5 transition-all duration-300 ease-in-out group-hover:w-full group-hover:left-0"
                style={{ backgroundColor: blue }}
              ></span>
            </li>
            {currentUser?.role === 'ADMIN' && (
              <li className="relative text-sm font-black cursor-pointer bg-black text-white px-2.5 py-1 border border-black hover:bg-[#5b5fef] transition-colors">
                <Link to="/admin" className="flex items-center gap-1">
                  ADMIN
                </Link>
              </li>
            )}
          </ul>

          {/* Header Action Icons */}
          <span className="flex gap-1.5 sm:gap-2.5 items-center shrink-0">
            {/* Theme Toggle Header Button */}
            <button
              onClick={handleToggleTheme}
              className="flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 border-2 border-black dark:border-gray-700 bg-white dark:bg-gray-900 transition-all duration-300 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] active:scale-90 cursor-pointer shrink-0"
              title={currentTheme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {currentTheme === 'dark' ? (
                <IoSunnyOutline size={18} className="text-yellow-400" />
              ) : (
                <IoMoonOutline size={18} className="text-black" />
              )}
            </button>

            {/* Search Bar */}
            <div className="relative" ref={searchContainerRef}>
              <div
                className={`flex items-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 h-9 sm:h-10 border-2 border-black dark:border-gray-700 transition-all duration-300 bg-white dark:bg-gray-900 ${
                  mobileSearchOpen
                    ? 'w-48 sm:w-56'
                    : 'w-9 sm:w-auto sm:min-w-[160px] md:min-w-[200px]'
                }`}
              >
                <IoSearchSharp
                  size={18}
                  className="text-black dark:text-white shrink-0 cursor-pointer"
                  onClick={() => {
                    if (!mobileSearchOpen && window.innerWidth < 640) {
                      setMobileSearchOpen(true);
                    } else {
                      handleSearchSubmit();
                    }
                  }}
                />
                <input
                  type="text"
                  placeholder="SEARCH..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSearchResults(true);
                  }}
                  onFocus={() => setShowSearchResults(true)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit()}
                  className={`text-xs bg-transparent outline-none placeholder:text-gray-400 font-bold ${
                    mobileSearchOpen ? 'block w-full' : 'hidden sm:block w-full'
                  }`}
                  style={styles.font}
                />
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setShowSearchResults(false);
                    }}
                    className="text-gray-400 hover:text-black dark:hover:text-white font-bold text-xs shrink-0"
                  >
                    ×
                  </button>
                )}
              </div>

              {/* Live Search Results Dropdown Preview */}
              {showSearchResults && searchQuery.trim() && (
                <div className="absolute right-0 top-12 w-64 sm:w-80 bg-white dark:bg-black border-3 border-black dark:border-gray-700 shadow-[6px_6px_0_0_#000] dark:shadow-[6px_6px_0_0_#333] z-50 p-2 font-mono space-y-2">
                  <div className="text-[10px] font-bold text-gray-500 border-b border-gray-200 dark:border-gray-800 pb-1 px-2 flex justify-between">
                    <span>SEARCH RESULTS</span>
                    <span>{searchResults.length} FOUND</span>
                  </div>

                  {searchResults.length === 0 ? (
                    <div className="p-3 text-xs text-center font-bold text-gray-500">
                      No items matched "{searchQuery}"
                    </div>
                  ) : (
                    <div className="max-h-60 overflow-y-auto space-y-1">
                      {searchResults.slice(0, 5).map((prod) => (
                        <div
                          key={prod.id}
                          onClick={() => handleSearchSubmit(prod.name)}
                          className="flex items-center gap-3 p-2 hover:bg-gray-100 dark:hover:bg-gray-900 border border-transparent hover:border-black dark:hover:border-white transition-colors cursor-pointer"
                        >
                          <img
                            src={prod.img}
                            alt={prod.name}
                            className="w-9 h-9 object-cover border border-black shrink-0"
                          />
                          <div className="overflow-hidden flex-1">
                            <p className="text-[10px] font-bold text-[#5b5fef]">
                              {prod.category}
                            </p>
                            <p className="text-xs font-black truncate leading-tight">
                              {prod.name}
                            </p>
                            <p className="text-[11px] font-bold">
                              ${prod.price.toFixed(2)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={() => handleSearchSubmit()}
                    className="w-full text-center text-xs font-black bg-black text-white py-1.5 hover:bg-[#5b5fef] transition-colors cursor-pointer"
                  >
                    VIEW ALL RESULTS &rarr;
                  </button>
                </div>
              )}
            </div>

            {/* Favourites Action Icon Button */}
            <button
              onClick={() => navigate('/shop?category=FAVOURITES')}
              className="relative flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 border-2 border-black dark:border-gray-700 bg-white dark:bg-gray-900 transition-all duration-300 ease-in-out hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:scale-90 cursor-pointer shrink-0"
              aria-label="Favourites"
              title="View Favourites"
            >
              {favouritesCount > 0 ? (
                <IoHeart size={18} className="text-red-500" />
              ) : (
                <IoHeartOutline size={18} className="text-black dark:text-white" />
              )}
              {favouritesCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] sm:text-[10px] font-black w-4.5 h-4.5 sm:w-5 sm:h-5 flex items-center justify-center border-2 border-black rounded-full shadow-[1px_1px_0_0_#000]">
                  {favouritesCount}
                </span>
              )}
            </button>

            {/* Cart Header Button */}
            <button
              onClick={() => setShowCartDrawer(true)}
              className="relative flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 bg-[#5b5fef] border-2 border-black dark:border-gray-700 transition-all duration-300 ease-in-out hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:scale-90 cursor-pointer shrink-0"
              aria-label="Shopping Cart"
              title="Shopping Cart"
            >
              <MdOutlineShoppingCart size={18} className="text-white" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] sm:text-[10px] font-black w-4.5 h-4.5 sm:w-5 sm:h-5 flex items-center justify-center border-2 border-black rounded-full shadow-[1px_1px_0_0_#000]">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Account Header Button */}
            <button
              onClick={handleAccountClick}
              className={`relative flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 border-2 border-black dark:border-gray-700 transition-all duration-300 ease-in-out hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:scale-90 cursor-pointer shrink-0 ${
                currentUser ? 'bg-emerald-50 dark:bg-emerald-950' : 'bg-white dark:bg-gray-900'
              }`}
              aria-label="Account"
              title={currentUser ? `Logged in as ${currentUser.email || 'User'}` : 'Account'}
            >
              <IoPersonOutline size={18} className="text-black dark:text-white" />
              {currentUser && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-emerald-500 border-2 border-black rounded-full"></span>
              )}
            </button>
          </span>
        </header>

        {/* Account Modal */}
        <AccountModal
          isOpen={showAccountModal}
          onClose={() => {
            setShowAccountModal(false);
            syncAllState();
          }}
          onLogout={handleLogout}
        />

        {/* Cart Drawer */}
        <CartDrawer
          isOpen={showCartDrawer}
          onClose={() => {
            setShowCartDrawer(false);
            syncAllState();
          }}
        />
      </main>
    </div>
  );
};

export default Navbar;
