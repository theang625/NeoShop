import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  IoGridOutline,
  IoCubeOutline,
  IoCartOutline,
  IoPeopleOutline,
  IoPricetagOutline,
  IoSettingsOutline,
  IoAddSharp,
  IoPencilSharp,
  IoTrashOutline,
  IoSearchSharp,
  IoCheckmarkCircle,
  IoCloseSharp,
  IoArrowBack,
  IoRefreshOutline,
  IoFlameOutline,
  IoEyeOutline,
  IoSparklesOutline,
  IoSunnyOutline,
  IoMoonOutline,
} from 'react-icons/io5';
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  resetProductsToDefault,
} from '../../utils/products';
import { getOrders, updateOrderStatus, deleteOrder } from '../../utils/orders';
import { getPromos, addPromo, deletePromo } from '../../utils/promos';
import { getSettings, saveSettings } from '../../utils/settings';
import { getTheme, toggleTheme } from '../../utils/theme';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const mono = `'JetBrains Mono', 'Courier New', monospace`;

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'products' | 'orders' | 'users' | 'promos' | 'settings'
  const [products, setProducts] = useState(getProducts());
  const [orders, setOrders] = useState(getOrders());
  const [promos, setPromos] = useState(getPromos());
  const [settings, setSettingsState] = useState(getSettings());
  const [users, setUsers] = useState([]);
  const [currentTheme, setCurrentTheme] = useState(getTheme());

  // Toast alert
  const [toast, setToast] = useState(null);

  // Search & Filters
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('ALL');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('ALL');

  // Modals / Forms
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    category: 'SNEAKERS',
    price: '',
    desc: '',
    img: '',
    tag: 'NEW',
    stock: 20,
    status: 'Active',
  });

  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const [showPromoModal, setShowPromoModal] = useState(false);
  const [promoForm, setPromoForm] = useState({
    code: '',
    type: 'percentage',
    value: 10,
    minSpend: 0,
    description: '',
    status: 'Active',
  });

  // Sync state
  const syncAll = () => {
    setProducts(getProducts());
    setOrders(getOrders());
    setPromos(getPromos());
    setSettingsState(getSettings());
    setCurrentTheme(getTheme());
    loadUsers();
  };

  const loadUsers = () => {
    try {
      const storedUsers = localStorage.getItem('neoshop_users');
      let parsed = storedUsers ? JSON.parse(storedUsers) : [];
      if (!parsed.some((u) => u.email === 'admin@neoshop.io')) {
        parsed.unshift({
          id: 'u-1',
          firstName: 'Neo',
          lastName: 'Admin',
          email: 'admin@neoshop.io',
          role: 'ADMIN',
          status: 'Active',
          createdAt: '2026-01-01',
        });
      }
      setUsers(parsed);
      localStorage.setItem('neoshop_users', JSON.stringify(parsed));
    } catch {
      setUsers([]);
    }
  };

  useEffect(() => {
    syncAll();
    window.addEventListener('productsUpdated', syncAll);
    window.addEventListener('ordersUpdated', syncAll);
    window.addEventListener('promosUpdated', syncAll);
    window.addEventListener('settingsUpdated', syncAll);
    window.addEventListener('themeUpdated', syncAll);
    return () => {
      window.removeEventListener('productsUpdated', syncAll);
      window.removeEventListener('ordersUpdated', syncAll);
      window.removeEventListener('promosUpdated', syncAll);
      window.removeEventListener('settingsUpdated', syncAll);
      window.removeEventListener('themeUpdated', syncAll);
    };
  }, []);

  const showToastMsg = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Metrics calculation
  const totalRevenue = orders.reduce((sum, o) => sum + (o.status !== 'Cancelled' ? o.total : 0), 0);
  const totalOrdersCount = orders.length;
  const activeProductsCount = products.filter((p) => p.status === 'Active').length;
  const totalUsersCount = users.length;

  // Handlers for Products
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      category: 'SNEAKERS',
      price: '190.00',
      desc: 'High-grade tactical material built for urban performance.',
      img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      tag: 'NEW',
      stock: 20,
      status: 'Active',
    });
    setShowProductModal(true);
  };

  const handleOpenEditProduct = (prod) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name,
      category: prod.category,
      price: prod.price,
      desc: prod.desc || '',
      img: prod.img || '',
      tag: prod.tag || '',
      stock: prod.stock || 10,
      status: prod.status || 'Active',
    });
    setShowProductModal(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!productForm.name || !productForm.price) {
      showToastMsg('Product Name & Price are required', 'error');
      return;
    }

    if (editingProduct) {
      updateProduct(editingProduct.id, productForm);
      showToastMsg(`Updated product: ${productForm.name}`);
    } else {
      addProduct(productForm);
      showToastMsg(`Added new product: ${productForm.name}`);
    }
    setShowProductModal(false);
  };

  const handleDeleteProduct = (prod) => {
    if (window.confirm(`Are you sure you want to delete "${prod.name}"?`)) {
      deleteProduct(prod.id);
      showToastMsg(`Deleted product: ${prod.name}`, 'error');
    }
  };

  // Handlers for Orders
  const handleUpdateOrderStatus = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
    showToastMsg(`Order ${orderId} updated to ${newStatus}`);
  };

  const handleDeleteOrder = (orderId) => {
    if (window.confirm(`Delete order ${orderId}?`)) {
      deleteOrder(orderId);
      showToastMsg(`Deleted order ${orderId}`, 'error');
    }
  };

  // Handlers for Users
  const handleToggleUserRole = (email) => {
    const updated = users.map((u) => {
      if (u.email === email) {
        const nextRole = u.role === 'ADMIN' ? 'USER' : 'ADMIN';
        return { ...u, role: nextRole };
      }
      return u;
    });
    setUsers(updated);
    localStorage.setItem('neoshop_users', JSON.stringify(updated));
    showToastMsg('Updated user role');
  };

  const handleToggleUserStatus = (email) => {
    const updated = users.map((u) => {
      if (u.email === email) {
        const nextStatus = u.status === 'Active' ? 'Blocked' : 'Active';
        return { ...u, status: nextStatus };
      }
      return u;
    });
    setUsers(updated);
    localStorage.setItem('neoshop_users', JSON.stringify(updated));
    showToastMsg('Updated user status');
  };

  // Handlers for Promos
  const handleSavePromo = (e) => {
    e.preventDefault();
    if (!promoForm.code) return;
    addPromo(promoForm);
    showToastMsg(`Saved promo code: ${promoForm.code.toUpperCase()}`);
    setShowPromoModal(false);
  };

  const handleDeletePromo = (code) => {
    deletePromo(code);
    showToastMsg(`Deleted promo code: ${code}`, 'error');
  };

  // Handlers for Settings
  const handleSaveSettings = (e) => {
    e.preventDefault();
    saveSettings(settings);
    showToastMsg('Store settings saved successfully!');
  };

  // Filtered Products
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(productSearch.toLowerCase());
    const matchesCategory =
      productCategoryFilter === 'ALL' || p.category === productCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Filtered Orders
  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
      (o.customer?.fullName || '').toLowerCase().includes(orderSearch.toLowerCase()) ||
      (o.customer?.email || '').toLowerCase().includes(orderSearch.toLowerCase());
    const matchesStatus = orderStatusFilter === 'ALL' || o.status === orderStatusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 font-mono text-black dark:text-white transition-colors">
      {/* Toast Alert */}
      {toast && (
        <div
          className={`fixed top-6 right-6 z-50 p-4 border-3 border-black shadow-[6px_6px_0_0_#000] text-white font-bold text-sm flex items-center gap-2 ${
            toast.type === 'error' ? 'bg-red-600' : 'bg-[#5b5fef]'
          }`}
        >
          <IoSparklesOutline size={18} />
          {toast.msg}
        </div>
      )}

      {/* Top Admin Control Bar */}
      <header className="bg-black text-white border-b-4 border-black p-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/shop"
            className="flex items-center gap-1 text-xs font-bold bg-white text-black border-2 border-white px-2.5 py-1 hover:bg-[#5b5fef] hover:text-white transition-colors"
          >
            <IoArrowBack /> STOREFRONT
          </Link>
          <div className="h-4 w-0.5 bg-gray-700 hidden sm:block"></div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2">
            NEO-ADMIN <span className="bg-[#5b5fef] text-white text-xs px-2 py-0.5 border border-white">V2.4</span>
          </h1>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <button
            onClick={() => {
              const next = toggleTheme();
              setCurrentTheme(next);
            }}
            className="flex items-center gap-1.5 bg-gray-800 hover:bg-[#5b5fef] text-white border border-gray-600 px-3 py-1 font-bold transition-colors cursor-pointer"
            title="Toggle Light / Dark Mode"
          >
            {currentTheme === 'dark' ? (
              <>
                <IoSunnyOutline size={16} className="text-yellow-400" /> LIGHT MODE
              </>
            ) : (
              <>
                <IoMoonOutline size={16} className="text-purple-300" /> DARK MODE
              </>
            )}
          </button>

          <div className="flex items-center gap-2 bg-emerald-950 text-emerald-400 border border-emerald-500 px-3 py-1 font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            SYSTEM ONLINE
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-1 bg-white dark:bg-gray-900 border-3 border-black dark:border-gray-800 p-4 shadow-[6px_6px_0_0_#000] dark:shadow-[6px_6px_0_0_#333] space-y-4">
          <p className="text-xs font-black text-gray-400 border-b-2 border-gray-200 dark:border-gray-800 pb-2">
            NAVIGATION MODULES
          </p>

          <nav className="flex flex-col gap-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-3 p-3 font-bold text-sm border-2 border-black transition-all cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-[#5b5fef] text-white shadow-[3px_3px_0_0_#000]'
                  : 'bg-white hover:bg-gray-100'
              }`}
            >
              <IoGridOutline size={18} /> OVERVIEW
            </button>

            <button
              onClick={() => setActiveTab('products')}
              className={`flex items-center justify-between p-3 font-bold text-sm border-2 border-black transition-all cursor-pointer ${
                activeTab === 'products'
                  ? 'bg-[#5b5fef] text-white shadow-[3px_3px_0_0_#000]'
                  : 'bg-white hover:bg-gray-100'
              }`}
            >
              <span className="flex items-center gap-3">
                <IoCubeOutline size={18} /> PRODUCTS
              </span>
              <span className="text-xs bg-black text-white px-2 py-0.5 font-bold">
                {products.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`flex items-center justify-between p-3 font-bold text-sm border-2 border-black transition-all cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-[#5b5fef] text-white shadow-[3px_3px_0_0_#000]'
                  : 'bg-white hover:bg-gray-100'
              }`}
            >
              <span className="flex items-center gap-3">
                <IoCartOutline size={18} /> ORDERS
              </span>
              <span className="text-xs bg-red-500 text-white px-2 py-0.5 font-bold">
                {orders.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('users')}
              className={`flex items-center justify-between p-3 font-bold text-sm border-2 border-black transition-all cursor-pointer ${
                activeTab === 'users'
                  ? 'bg-[#5b5fef] text-white shadow-[3px_3px_0_0_#000]'
                  : 'bg-white hover:bg-gray-100'
              }`}
            >
              <span className="flex items-center gap-3">
                <IoPeopleOutline size={18} /> ACCOUNTS
              </span>
              <span className="text-xs bg-gray-800 text-white px-2 py-0.5 font-bold">
                {users.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('promos')}
              className={`flex items-center justify-between p-3 font-bold text-sm border-2 border-black transition-all cursor-pointer ${
                activeTab === 'promos'
                  ? 'bg-[#5b5fef] text-white shadow-[3px_3px_0_0_#000]'
                  : 'bg-white hover:bg-gray-100'
              }`}
            >
              <span className="flex items-center gap-3">
                <IoPricetagOutline size={18} /> PROMO CODES
              </span>
              <span className="text-xs bg-emerald-600 text-white px-2 py-0.5 font-bold">
                {promos.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-3 p-3 font-bold text-sm border-2 border-black transition-all cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-[#5b5fef] text-white shadow-[3px_3px_0_0_#000]'
                  : 'bg-white hover:bg-gray-100'
              }`}
            >
              <IoSettingsOutline size={18} /> STORE SETTINGS
            </button>
          </nav>

          <div className="pt-4 border-t-2 border-black space-y-2">
            <button
              onClick={() => {
                if (window.confirm('Reset catalog products to original default list?')) {
                  resetProductsToDefault();
                  showToastMsg('Products reset to defaults');
                }
              }}
              className="w-full flex items-center justify-center gap-2 p-2 bg-gray-200 border-2 border-black text-xs font-bold hover:bg-yellow-200 transition-colors cursor-pointer"
            >
              <IoRefreshOutline size={16} /> RESET CATALOG DATA
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="lg:col-span-4 space-y-6">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border-3 border-black p-5 shadow-[5px_5px_0_0_#000] relative overflow-hidden">
                  <p className="text-xs font-black text-gray-500">TOTAL REVENUE</p>
                  <p className="text-2xl sm:text-3xl font-black mt-1 text-[#5b5fef]">
                    ${totalRevenue.toFixed(2)}
                  </p>
                  <div className="mt-2 text-[11px] font-bold text-emerald-600 flex items-center gap-1">
                    ↑ 18.4% FROM LAST MONTH
                  </div>
                </div>

                <div className="bg-white border-3 border-black p-5 shadow-[5px_5px_0_0_#000] relative overflow-hidden">
                  <p className="text-xs font-black text-gray-500">TOTAL ORDERS</p>
                  <p className="text-2xl sm:text-3xl font-black mt-1">{totalOrdersCount}</p>
                  <div className="mt-2 text-[11px] font-bold text-blue-600 flex items-center gap-1">
                    {orders.filter((o) => o.status === 'Processing').length} PENDING FULFILLMENT
                  </div>
                </div>

                <div className="bg-white border-3 border-black p-5 shadow-[5px_5px_0_0_#000] relative overflow-hidden">
                  <p className="text-xs font-black text-gray-500">ACTIVE PRODUCTS</p>
                  <p className="text-2xl sm:text-3xl font-black mt-1">{activeProductsCount}</p>
                  <div className="mt-2 text-[11px] font-bold text-purple-600 flex items-center gap-1">
                    IN 6 CATEGORIES
                  </div>
                </div>

                <div className="bg-white border-3 border-black p-5 shadow-[5px_5px_0_0_#000] relative overflow-hidden">
                  <p className="text-xs font-black text-gray-500">REGISTERED USERS</p>
                  <p className="text-2xl sm:text-3xl font-black mt-1">{totalUsersCount}</p>
                  <div className="mt-2 text-[11px] font-bold text-gray-600 flex items-center gap-1">
                    {users.filter((u) => u.role === 'ADMIN').length} ADMIN ACCESS
                  </div>
                </div>
              </div>

              {/* Quick Actions & Recent Orders Table */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Orders List */}
                <div className="lg:col-span-2 bg-white border-3 border-black p-5 shadow-[6px_6px_0_0_#000] space-y-4">
                  <div className="flex justify-between items-center border-b-2 border-black pb-3">
                    <h2 className="font-black text-lg flex items-center gap-2">
                      <IoCartOutline /> RECENT ORDERS LOG
                    </h2>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-xs font-bold text-[#5b5fef] hover:underline"
                    >
                      VIEW ALL &rarr;
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b-2 border-black bg-gray-100">
                          <th className="p-2 font-black">ORDER ID</th>
                          <th className="p-2 font-black">CUSTOMER</th>
                          <th className="p-2 font-black">TOTAL</th>
                          <th className="p-2 font-black">STATUS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 5).map((o) => (
                          <tr key={o.id} className="border-b border-gray-200 hover:bg-gray-50">
                            <td className="p-2 font-black">{o.id}</td>
                            <td className="p-2 font-bold">{o.customer?.fullName}</td>
                            <td className="p-2 font-bold">${o.total.toFixed(2)}</td>
                            <td className="p-2">
                              <span
                                className={`px-2 py-0.5 text-[10px] font-black border border-black ${
                                  o.status === 'Delivered'
                                    ? 'bg-emerald-200 text-emerald-900'
                                    : o.status === 'Shipped'
                                    ? 'bg-blue-200 text-blue-900'
                                    : o.status === 'Processing'
                                    ? 'bg-yellow-200 text-yellow-900'
                                    : 'bg-red-200 text-red-900'
                                }`}
                              >
                                {o.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Top Selling & Quick Add Banner */}
                <div className="bg-white border-3 border-black p-5 shadow-[6px_6px_0_0_#000] space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h2 className="font-black text-lg flex items-center gap-2 border-b-2 border-black pb-2">
                      <IoFlameOutline className="text-red-500" /> TOP CATALOG ITEMS
                    </h2>

                    <div className="space-y-3">
                      {products.slice(0, 3).map((p) => (
                        <div
                          key={p.id}
                          className="flex items-center gap-3 p-2 border border-black bg-gray-50"
                        >
                          <img
                            src={p.img}
                            alt={p.name}
                            className="w-12 h-12 object-cover border border-black"
                          />
                          <div className="overflow-hidden flex-1">
                            <p className="text-[10px] font-bold text-[#5b5fef]">{p.category}</p>
                            <p className="text-xs font-black truncate">{p.name}</p>
                            <p className="text-xs font-bold">${p.price.toFixed(2)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleOpenAddProduct}
                    className="w-full bg-[#5b5fef] text-white p-3 font-black text-xs border-2 border-black shadow-[3px_3px_0_0_#000] hover:bg-black transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <IoAddSharp size={18} /> CREATE NEW PRODUCT
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS */}
          {activeTab === 'products' && (
            <div className="bg-white border-3 border-black p-5 shadow-[6px_6px_0_0_#000] space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b-2 border-black pb-4">
                <div>
                  <h2 className="text-xl font-black">CATALOG & INVENTORY CONTROL</h2>
                  <p className="text-xs font-bold text-gray-500">
                    Add, edit, change prices or remove store items.
                  </p>
                </div>

                <button
                  onClick={handleOpenAddProduct}
                  className="bg-[#5b5fef] text-white p-3 font-black text-xs border-2 border-black shadow-[3px_3px_0_0_#000] hover:bg-black transition-all cursor-pointer flex items-center gap-2"
                >
                  <IoAddSharp size={18} /> ADD NEW ITEM
                </button>
              </div>

              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center border-2 border-black px-3 py-2 bg-gray-50">
                  <IoSearchSharp className="text-gray-400 mr-2 shrink-0" />
                  <input
                    type="text"
                    placeholder="SEARCH PRODUCTS..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    className="w-full bg-transparent outline-none text-xs font-bold"
                  />
                </div>

                <select
                  value={productCategoryFilter}
                  onChange={(e) => setProductCategoryFilter(e.target.value)}
                  className="border-2 border-black px-3 py-2 text-xs font-bold bg-white cursor-pointer"
                >
                  <option value="ALL">ALL CATEGORIES</option>
                  <option value="SNEAKERS">SNEAKERS</option>
                  <option value="WATCHES">WATCHES</option>
                  <option value="BAGS">BAGS</option>
                  <option value="JACKETS">JACKETS</option>
                  <option value="BACKPACKS">BACKPACKS</option>
                  <option value="SUNGLASSES">SUNGLASSES</option>
                </select>
              </div>

              {/* Products Grid / Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b-2 border-black bg-gray-100">
                      <th className="p-3 font-black">ITEM</th>
                      <th className="p-3 font-black">CATEGORY</th>
                      <th className="p-3 font-black">PRICE</th>
                      <th className="p-3 font-black">STOCK</th>
                      <th className="p-3 font-black">TAG</th>
                      <th className="p-3 font-black text-right">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="p-3 font-bold flex items-center gap-3">
                          <img
                            src={p.img}
                            alt={p.name}
                            className="w-10 h-10 object-cover border border-black shrink-0"
                          />
                          <div>
                            <p className="font-black text-sm">{p.name}</p>
                            <p className="text-[10px] text-gray-500 truncate max-w-xs">{p.desc}</p>
                          </div>
                        </td>
                        <td className="p-3 font-bold text-gray-700">{p.category}</td>
                        <td className="p-3 font-black text-sm text-[#5b5fef]">
                          ${p.price.toFixed(2)}
                        </td>
                        <td className="p-3 font-bold">{p.stock || 10} pcs</td>
                        <td className="p-3">
                          {p.tag ? (
                            <span className="bg-black text-white px-2 py-0.5 text-[10px] font-black border border-black">
                              {p.tag}
                            </span>
                          ) : (
                            <span className="text-gray-400 text-[10px]">-</span>
                          )}
                        </td>
                        <td className="p-3 text-right">
                          <div className="flex justify-end items-center gap-2">
                            <button
                              onClick={() => handleOpenEditProduct(p)}
                              className="p-1.5 bg-yellow-300 border border-black hover:bg-yellow-400 transition-colors cursor-pointer"
                              title="Edit Item"
                            >
                              <IoPencilSharp size={14} />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p)}
                              className="p-1.5 bg-red-500 text-white border border-black hover:bg-red-600 transition-colors cursor-pointer"
                              title="Delete Item"
                            >
                              <IoTrashOutline size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: ORDERS */}
          {activeTab === 'orders' && (
            <div className="bg-white border-3 border-black p-5 shadow-[6px_6px_0_0_#000] space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b-2 border-black pb-4">
                <div>
                  <h2 className="text-xl font-black">CUSTOMER ORDERS CONTROL</h2>
                  <p className="text-xs font-bold text-gray-500">
                    Track orders, change delivery status, and inspect transaction receipts.
                  </p>
                </div>
              </div>

              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center border-2 border-black px-3 py-2 bg-gray-50">
                  <IoSearchSharp className="text-gray-400 mr-2 shrink-0" />
                  <input
                    type="text"
                    placeholder="SEARCH ORDER ID / CUSTOMER NAME..."
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    className="w-full bg-transparent outline-none text-xs font-bold"
                  />
                </div>

                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="border-2 border-black px-3 py-2 text-xs font-bold bg-white cursor-pointer"
                >
                  <option value="ALL">ALL STATUSES</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              {/* Orders Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b-2 border-black bg-gray-100">
                      <th className="p-3 font-black">ORDER ID</th>
                      <th className="p-3 font-black">DATE</th>
                      <th className="p-3 font-black">CUSTOMER</th>
                      <th className="p-3 font-black">PAYMENT</th>
                      <th className="p-3 font-black">TOTAL</th>
                      <th className="p-3 font-black">STATUS</th>
                      <th className="p-3 font-black text-right">ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((o) => (
                      <tr key={o.id} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="p-3 font-black">{o.id}</td>
                        <td className="p-3 font-bold text-gray-500">{o.date}</td>
                        <td className="p-3">
                          <p className="font-bold">{o.customer?.fullName}</p>
                          <p className="text-[10px] text-gray-500">{o.customer?.phone}</p>
                        </td>
                        <td className="p-3 font-bold text-gray-700">{o.paymentMethod}</td>
                        <td className="p-3 font-black text-sm text-[#5b5fef]">
                          ${o.total.toFixed(2)}
                        </td>
                        <td className="p-3">
                          <select
                            value={o.status}
                            onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                            className={`px-2 py-1 text-xs font-black border-2 border-black cursor-pointer ${
                              o.status === 'Delivered'
                                ? 'bg-emerald-100 text-emerald-900'
                                : o.status === 'Shipped'
                                ? 'bg-blue-100 text-blue-900'
                                : o.status === 'Processing'
                                ? 'bg-yellow-100 text-yellow-900'
                                : 'bg-red-100 text-red-900'
                            }`}
                          >
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="p-3 text-right">
                          <div className="flex justify-end items-center gap-2">
                            <button
                              onClick={() => {
                                setSelectedOrder(o);
                                setShowOrderModal(true);
                              }}
                              className="p-1.5 bg-blue-100 border border-black hover:bg-blue-200 cursor-pointer"
                              title="View Order Details"
                            >
                              <IoEyeOutline size={16} />
                            </button>
                            <button
                              onClick={() => handleDeleteOrder(o.id)}
                              className="p-1.5 bg-red-500 text-white border border-black hover:bg-red-600 cursor-pointer"
                              title="Delete Order"
                            >
                              <IoTrashOutline size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: USERS */}
          {activeTab === 'users' && (
            <div className="bg-white border-3 border-black p-5 shadow-[6px_6px_0_0_#000] space-y-6">
              <div className="border-b-2 border-black pb-4">
                <h2 className="text-xl font-black">USER ACCOUNTS & PERMISSIONS</h2>
                <p className="text-xs font-bold text-gray-500">
                  Manage registered accounts, grant Admin role, or suspend accounts.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b-2 border-black bg-gray-100">
                      <th className="p-3 font-black">USER ID</th>
                      <th className="p-3 font-black">NAME</th>
                      <th className="p-3 font-black">EMAIL</th>
                      <th className="p-3 font-black">ROLE</th>
                      <th className="p-3 font-black">STATUS</th>
                      <th className="p-3 font-black text-right">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id || u.email} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="p-3 font-black">{u.id || 'u-user'}</td>
                        <td className="p-3 font-bold">{`${u.firstName || ''} ${u.lastName || ''}`}</td>
                        <td className="p-3 font-bold text-gray-700">{u.email}</td>
                        <td className="p-3">
                          <span
                            className={`px-2.5 py-1 text-[10px] font-black border border-black ${
                              u.role === 'ADMIN'
                                ? 'bg-purple-600 text-white'
                                : 'bg-gray-200 text-black'
                            }`}
                          >
                            {u.role || 'USER'}
                          </span>
                        </td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 text-[10px] font-black border border-black ${
                              u.status === 'Active'
                                ? 'bg-emerald-200 text-emerald-900'
                                : 'bg-red-200 text-red-900'
                            }`}
                          >
                            {u.status || 'Active'}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <div className="flex justify-end items-center gap-2">
                            <button
                              onClick={() => handleToggleUserRole(u.email)}
                              className="px-2 py-1 bg-gray-200 border border-black font-bold hover:bg-gray-300 text-[10px] cursor-pointer"
                            >
                              {u.role === 'ADMIN' ? 'DEMOTE TO USER' : 'MAKE ADMIN'}
                            </button>
                            <button
                              onClick={() => handleToggleUserStatus(u.email)}
                              className={`px-2 py-1 border border-black font-bold text-[10px] cursor-pointer ${
                                u.status === 'Active'
                                  ? 'bg-red-100 hover:bg-red-200 text-red-700'
                                  : 'bg-emerald-100 hover:bg-emerald-200 text-emerald-700'
                              }`}
                            >
                              {u.status === 'Active' ? 'BLOCK' : 'UNBLOCK'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: PROMO CODES */}
          {activeTab === 'promos' && (
            <div className="bg-white border-3 border-black p-5 shadow-[6px_6px_0_0_#000] space-y-6">
              <div className="flex justify-between items-center border-b-2 border-black pb-4">
                <div>
                  <h2 className="text-xl font-black">STORE PROMO CODES</h2>
                  <p className="text-xs font-bold text-gray-500">
                    Create discount vouchers and special promotional codes for customers.
                  </p>
                </div>
                <button
                  onClick={() => setShowPromoModal(true)}
                  className="bg-[#5b5fef] text-white p-3 font-black text-xs border-2 border-black shadow-[3px_3px_0_0_#000] hover:bg-black transition-all cursor-pointer flex items-center gap-2"
                >
                  <IoAddSharp size={18} /> CREATE PROMO CODE
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {promos.map((p) => (
                  <div
                    key={p.code}
                    className="border-2 border-black p-4 bg-gray-50 shadow-[4px_4px_0_0_#000] flex justify-between items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="bg-black text-white px-2.5 py-1 text-sm font-black tracking-wider">
                          {p.code}
                        </span>
                        <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-500 px-2 py-0.5">
                          {p.type.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-gray-700 mt-2">{p.description}</p>
                      <p className="text-[10px] font-bold text-gray-500 mt-0.5">
                        VALUE: {p.type === 'percentage' ? `${p.value}%` : `$${p.value}`} | MIN SPEND: ${p.minSpend}
                      </p>
                    </div>

                    <button
                      onClick={() => handleDeletePromo(p.code)}
                      className="p-2 bg-red-500 text-white border border-black hover:bg-red-600 transition-colors cursor-pointer"
                      title="Delete Code"
                    >
                      <IoTrashOutline size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="bg-white border-3 border-black p-5 shadow-[6px_6px_0_0_#000] space-y-6">
              <div className="border-b-2 border-black pb-4">
                <h2 className="text-xl font-black">STORE CONFIGURATION</h2>
                <p className="text-xs font-bold text-gray-500">
                  Global parameters, top announcement banner message, and store policy settings.
                </p>
              </div>

              <form onSubmit={handleSaveSettings} className="space-y-4 max-w-2xl">
                <div>
                  <label className="block text-xs font-black mb-1">TOP ANNOUNCEMENT BANNER</label>
                  <textarea
                    rows={2}
                    value={settings.announcement}
                    onChange={(e) =>
                      setSettingsState({ ...settings, announcement: e.target.value })
                    }
                    className="w-full border-2 border-black p-3 text-xs font-bold outline-none bg-gray-50 focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black mb-1">
                      FREE SHIPPING THRESHOLD ($)
                    </label>
                    <input
                      type="number"
                      value={settings.freeShippingThreshold}
                      onChange={(e) =>
                        setSettingsState({
                          ...settings,
                          freeShippingThreshold: parseFloat(e.target.value) || 0,
                        })
                      }
                      className="w-full border-2 border-black p-3 text-xs font-bold outline-none bg-gray-50 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black mb-1">ESTIMATED TAX RATE (%)</label>
                    <input
                      type="number"
                      value={settings.taxRate}
                      onChange={(e) =>
                        setSettingsState({
                          ...settings,
                          taxRate: parseFloat(e.target.value) || 0,
                        })
                      }
                      className="w-full border-2 border-black p-3 text-xs font-bold outline-none bg-gray-50 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black mb-1">SUPPORT EMAIL</label>
                  <input
                    type="email"
                    value={settings.supportEmail}
                    onChange={(e) =>
                      setSettingsState({ ...settings, supportEmail: e.target.value })
                    }
                    className="w-full border-2 border-black p-3 text-xs font-bold outline-none bg-gray-50 focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#5b5fef] text-white p-3 font-black text-xs border-2 border-black shadow-[3px_3px_0_0_#000] hover:bg-black transition-all cursor-pointer flex items-center gap-2"
                >
                  <IoCheckmarkCircle size={18} /> SAVE STORE CONFIGURATION
                </button>
              </form>
            </div>
          )}
        </main>
      </div>

      {/* MODAL: ADD / EDIT PRODUCT */}
      {showProductModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white border-4 border-black p-6 w-full max-w-lg shadow-[8px_8px_0_0_#000] space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b-2 border-black pb-3">
              <h3 className="font-black text-lg">
                {editingProduct ? 'EDIT PRODUCT' : 'ADD NEW PRODUCT'}
              </h3>
              <button
                onClick={() => setShowProductModal(false)}
                className="p-1 border border-black hover:bg-red-500 hover:text-white cursor-pointer"
              >
                <IoCloseSharp size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs font-bold">
              <div>
                <label className="block mb-1">PRODUCT NAME</label>
                <input
                  type="text"
                  required
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className="w-full border-2 border-black p-2.5 outline-none bg-gray-50"
                  placeholder="e.g. SNEAKERS A-02 MATRIX"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1">CATEGORY</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full border-2 border-black p-2.5 outline-none bg-white cursor-pointer"
                  >
                    <option value="SNEAKERS">SNEAKERS</option>
                    <option value="WATCHES">WATCHES</option>
                    <option value="BAGS">BAGS</option>
                    <option value="JACKETS">JACKETS</option>
                    <option value="BACKPACKS">BACKPACKS</option>
                    <option value="SUNGLASSES">SUNGLASSES</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1">PRICE ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    className="w-full border-2 border-black p-2.5 outline-none bg-gray-50"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1">IMAGE URL</label>
                <input
                  type="url"
                  value={productForm.img}
                  onChange={(e) => setProductForm({ ...productForm, img: e.target.value })}
                  className="w-full border-2 border-black p-2.5 outline-none bg-gray-50"
                  placeholder="https://images.unsplash.com/..."
                />
              </div>

              <div>
                <label className="block mb-1">DESCRIPTION</label>
                <textarea
                  rows={3}
                  value={productForm.desc}
                  onChange={(e) => setProductForm({ ...productForm, desc: e.target.value })}
                  className="w-full border-2 border-black p-2.5 outline-none bg-gray-50"
                  placeholder="Product specs and tactical features..."
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1">TAG / BADGE</label>
                  <select
                    value={productForm.tag || ''}
                    onChange={(e) =>
                      setProductForm({ ...productForm, tag: e.target.value || null })
                    }
                    className="w-full border-2 border-black p-2.5 outline-none bg-white cursor-pointer"
                  >
                    <option value="">NONE</option>
                    <option value="NEW">NEW</option>
                    <option value="LIMITED">LIMITED</option>
                    <option value="HOT">HOT</option>
                    <option value="SALE">SALE</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1">STOCK UNITS</label>
                  <input
                    type="number"
                    value={productForm.stock}
                    onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                    className="w-full border-2 border-black p-2.5 outline-none bg-gray-50"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="p-3 border-2 border-black bg-gray-200 font-bold cursor-pointer hover:bg-gray-300"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="p-3 border-2 border-black bg-[#5b5fef] text-white font-bold cursor-pointer hover:bg-black shadow-[3px_3px_0_0_#000]"
                >
                  SAVE PRODUCT
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: VIEW ORDER DETAILS */}
      {showOrderModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white border-4 border-black p-6 w-full max-w-lg shadow-[8px_8px_0_0_#000] space-y-4 max-h-[90vh] overflow-y-auto font-mono text-xs">
            <div className="flex justify-between items-center border-b-2 border-black pb-3">
              <h3 className="font-black text-lg">ORDER RECEIPT DETAILS: {selectedOrder.id}</h3>
              <button
                onClick={() => setShowOrderModal(false)}
                className="p-1 border border-black hover:bg-red-500 hover:text-white cursor-pointer"
              >
                <IoCloseSharp size={20} />
              </button>
            </div>

            <div className="bg-gray-100 p-3 border-2 border-black space-y-1 font-bold">
              <p>CUSTOMER: {selectedOrder.customer?.fullName}</p>
              <p>EMAIL: {selectedOrder.customer?.email}</p>
              <p>PHONE: {selectedOrder.customer?.phone}</p>
              <p>ADDRESS: {selectedOrder.customer?.address}, {selectedOrder.customer?.city}</p>
              <p>DATE: {selectedOrder.date}</p>
              <p>PAYMENT METHOD: {selectedOrder.paymentMethod}</p>
            </div>

            <div className="space-y-2">
              <p className="font-black border-b border-gray-300 pb-1">ORDERED ITEMS:</p>
              {selectedOrder.items?.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-1 border-b border-gray-100">
                  <span className="font-bold">{item.quantity}x {item.name}</span>
                  <span className="font-black">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t-2 border-black pt-3 space-y-1 font-bold">
              <div className="flex justify-between">
                <span>SUBTOTAL:</span>
                <span>${selectedOrder.subtotal?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-emerald-600">
                <span>DISCOUNT:</span>
                <span>-${selectedOrder.discount?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>TAX:</span>
                <span>${selectedOrder.tax?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>SHIPPING:</span>
                <span>${selectedOrder.shipping?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-black border-t-2 border-black pt-2 text-[#5b5fef]">
                <span>TOTAL:</span>
                <span>${selectedOrder.total?.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => setShowOrderModal(false)}
              className="w-full p-3 bg-black text-white font-black border-2 border-black hover:bg-[#5b5fef] transition-colors cursor-pointer mt-4"
            >
              CLOSE RECEIPT
            </button>
          </div>
        </div>
      )}

      {/* MODAL: CREATE PROMO CODE */}
      {showPromoModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white border-4 border-black p-6 w-full max-w-md shadow-[8px_8px_0_0_#000] space-y-4">
            <div className="flex justify-between items-center border-b-2 border-black pb-3">
              <h3 className="font-black text-lg">NEW PROMO CODE</h3>
              <button
                onClick={() => setShowPromoModal(false)}
                className="p-1 border border-black hover:bg-red-500 hover:text-white cursor-pointer"
              >
                <IoCloseSharp size={20} />
              </button>
            </div>

            <form onSubmit={handleSavePromo} className="space-y-3 text-xs font-bold">
              <div>
                <label className="block mb-1">PROMO CODE (UPPERCASE)</label>
                <input
                  type="text"
                  required
                  value={promoForm.code}
                  onChange={(e) => setPromoForm({ ...promoForm, code: e.target.value.toUpperCase() })}
                  className="w-full border-2 border-black p-2.5 outline-none uppercase bg-gray-50"
                  placeholder="e.g. VIP50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1">DISCOUNT TYPE</label>
                  <select
                    value={promoForm.type}
                    onChange={(e) => setPromoForm({ ...promoForm, type: e.target.value })}
                    className="w-full border-2 border-black p-2.5 outline-none bg-white cursor-pointer"
                  >
                    <option value="percentage">PERCENTAGE (%)</option>
                    <option value="fixed">FIXED AMOUNT ($)</option>
                    <option value="shipping">FREE SHIPPING</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1">VALUE</label>
                  <input
                    type="number"
                    value={promoForm.value}
                    onChange={(e) => setPromoForm({ ...promoForm, value: e.target.value })}
                    className="w-full border-2 border-black p-2.5 outline-none bg-gray-50"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1">MINIMUM SPEND ($)</label>
                <input
                  type="number"
                  value={promoForm.minSpend}
                  onChange={(e) => setPromoForm({ ...promoForm, minSpend: e.target.value })}
                  className="w-full border-2 border-black p-2.5 outline-none bg-gray-50"
                />
              </div>

              <div>
                <label className="block mb-1">DESCRIPTION</label>
                <input
                  type="text"
                  value={promoForm.description}
                  onChange={(e) => setPromoForm({ ...promoForm, description: e.target.value })}
                  className="w-full border-2 border-black p-2.5 outline-none bg-gray-50"
                  placeholder="e.g. 15% OFF orders over $150"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowPromoModal(false)}
                  className="p-2.5 border-2 border-black bg-gray-200 font-bold cursor-pointer"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="p-2.5 border-2 border-black bg-[#5b5fef] text-white font-bold cursor-pointer hover:bg-black shadow-[3px_3px_0_0_#000]"
                >
                  SAVE CODE
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
