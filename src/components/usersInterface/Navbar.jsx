import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import  AccountModal  from './AccountModal';
import { FiMenu } from 'react-icons/fi';
import { IoCloseSharp, IoPersonOutline, IoSearchSharp } from 'react-icons/io5';
import { AiOutlineQuestionCircle } from 'react-icons/ai';
import { GoArrowRight } from 'react-icons/go';
import { IoMdPaper } from 'react-icons/io';
import { MdOutlineShoppingCart, MdLogout } from 'react-icons/md';

const Navbar = () => {
  const navy = '#0d1020';
  const ink = '#0a0c16';
  const blue = '#5b5fef';
  const border = '#e3e3e8';
  const mono = `'JetBrains Mono', 'Courier New', monospace`;

  const styles = {
    font: {
      fontFamily: mono,
    },
  };

  const navigate = useNavigate();
  const [showAccountModal, setShowAccountModal] = useState(false);

  const handleAccountClick = () => {
    const user = localStorage.getItem('user');
    if (!user) {
      setShowAccountModal(true);
    } else {
      navigate('/account');
    }
  };

  function useDeviceType() {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
      // Define the mobile breakpoint (e.g., max-width: 768px)
      const mediaQuery = window.matchMedia('(max-width: 768px)');
      const tablet = window.matchMedia('(max-width: 768px)');

      // Set initial state
      setIsMobile(mediaQuery.matches);

      // Listener for window size changes
      const handlerMobile = (e) => setIsMobile(e.matches);

      // Add listener
      mediaQuery.addEventListener('change', handlerMobile);

      // Clean up listener on unmount
      return () => mediaQuery.removeEventListener('change', handlerMobile);
    }, []);

    return isMobile;
  }

  const isMobile = useDeviceType();
  const handleSearch = false;

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="bg-gray-100">
      {/*Sidebar*/}
      <div
        className={`fixed top-0 left-0 z-100 bg-white w-100 h-screen shadow duration-500 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } transition-transform `}
      >
        <div
          className="flex justify-between items-center p-4 border-b-2"
          style={styles.font}
        >
          <div className="text-2xl font-bold">NEO-SHOP</div>
          <button
            className="text-xl p-2 border-3 transition-all duration-100 ease-in-out hover:bg-red-100 hover:text-red-500 active:scale-90 hover:shadow-[-4px_4px_0px_0px]"
            onClick={() => setSidebarOpen(false)}
          >
            <IoCloseSharp size={20} />
          </button>
        </div>

        {/*Navbar for Sidebar*/}
        <div className="p-4 flex flex-col space-y-2 ">
          <div
            className={`flex items-center gap-2 p-2 h-15 mb-5 transition-all duration-300 ease-in-out hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none cursor-pointer ${isMobile ? 'border-3' : 'border-2'}`}
          >
            <IoSearchSharp size={20} className="text-black-800 shrink-0" />
            <input
              type="text"
              placeholder="Search..."
              onKeyDown={(e) => e.key === 'Enter' && handleSearch(true)}
              className="text-xl bg-transparent outline-none w-full placeholder:text-gray-500"
              style={styles.font}
            />
          </div>
          <ul
            className={`${isMobile ? '' : 'hidden'} sm:flex flex-col h-full`}
            style={styles.font}
          >
            <span className="group my-1 flex border-3 justify-between items-center p-2 h-15 transition-all duration-300 hover:border-[#5b5fef] hover:bg-gray-100 ease-in-out hover:shadow-[4px_0px_0px_0px_#5b5fef] active:shadow cursor-pointer">
              <li className="text-xl font-bold cursor-pointer transition-colors duration-300 ease-in-out group-hover:text-[#5b5fef]">
                SHOP
              </li>
              <GoArrowRight
                size={20}
                className="text-black-800 transition-colors duration-300 ease-in-out group-hover:text-[#5b5fef]"
              />
            </span>
            <span className="group my-1 flex border-3 justify-between items-center p-2 h-15 transition-all duration-300 hover:border-[#5b5fef] hover:bg-gray-100 ease-in-out hover:shadow-[4px_0px_0px_0px_#5b5fef] active:shadow cursor-pointer">
              <li className="text-xl font-bold cursor-pointer transition-colors duration-300 ease-in-out group-hover:text-[#5b5fef]">
                CATEGORIES
              </li>
              <GoArrowRight
                size={20}
                className="text-black-800 transition-colors duration-300 ease-in-out group-hover:text-[#5b5fef]"
              />
            </span>
            <span className="group my-1 flex border-3 justify-between items-center p-2 h-15 transition-all duration-300 hover:border-[#5b5fef] hover:bg-gray-100 ease-in-out hover:shadow-[4px_0px_0px_0px_#5b5fef] active:shadow cursor-pointer">
              <li className="text-xl font-bold cursor-pointer transition-colors duration-300 ease-in-out group-hover:text-[#5b5fef]">
                FAVOURITES
              </li>
              <GoArrowRight
                size={20}
                className="text-black-800 transition-colors duration-300 ease-in-out group-hover:text-[#5b5fef]"
              />
            </span>
          </ul>
          <div className="p-2 space-y-4">
            <div className="border-t-2 border-dashed border-black my-4"></div>
            <ul className="flex flex-col gap-4" style={styles.font}>
              <li className="flex items-center gap-2 text-sm font-bold cursor-pointer hover:text-[#5b5fef] transition-colors duration-300 ease-in-out">
                <IoPersonOutline size={18} />
                ACCOUNT
              </li>
              <li className="flex items-center gap-2 text-sm font-bold cursor-pointer hover:text-[#5b5fef] transition-colors duration-300 ease-in-out">
                <IoMdPaper size={18} />
                ACCOUNT
              </li>
              <li className="flex items-center gap-2 text-sm font-bold cursor-pointer hover:text-[#5b5fef] transition-colors duration-300 ease-in-out">
                <AiOutlineQuestionCircle size={18} />
                SUPPORT
              </li>
            </ul>
          </div>
          <div className="items-center justify-center">
            <button
              className="w-full bg-red-700 text-white p-3 font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 ease-in-out hover:shadow-[4px_3px_0px_0px_#8C1806] hover:bg-red-800 active:scale-95"
              style={styles.font}
            >
              LOGOUT
              <MdLogout size={20} />
            </button>
          </div>
        </div>
      </div>
      <main className="border-b-2 border-gray-600 bg-gray-100">
        {/*Header*/}
        <header className="flex bg justify-between items-center justify-content-center p-4 max-w-7xl mx-auto">
          <button
            className={`lg:hidden p-2 border-3 transition-all duration-300 ease-in-out hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:scale-90 active:shadow-none cursor-pointer ${sidebarOpen ? 'hidden' : ''} `}
            onClick={() => setSidebarOpen(true)}
          >
            <FiMenu className="text-xl font-bold" />
          </button>

          {!sidebarOpen && (
            <h1
              className="ml-5 font-bold text-3xl items-center"
              style={styles.font}
            >
              NEO-SHOP
            </h1>
          )}
          <ul
            className={`${isMobile ? 'hidden' : 'block'} sm:hidden md:hidden lg:flex p-4 gap-6`}
            style={styles.font}
          >
            <li className="relative text-sm font-bold cursor-pointer group hover:text-[#5b5fef]">
              SHOP
              <span
                className="absolute left-1/2 -bottom-1 w-0 h-0.5 transition-all duration-300 ease-in-out group-hover:w-full group-hover:left-0"
                style={{ backgroundColor: blue }}
              ></span>
            </li>
            <li className="relative text-sm font-bold cursor-pointer group hover:text-[#5b5fef]">
              CATEGORIES
              <span
                className="absolute left-1/2 -bottom-1 w-0 h-0.5 transition-all duration-300 ease-in-out group-hover:w-full group-hover:left-0"
                style={{ backgroundColor: blue }}
              ></span>
            </li>
            <li className="relative text-sm font-bold cursor-pointer group hover:text-[#5b5fef]">
              FAVOURITES
              <span
                className="absolute left-1/2 -bottom-1 w-0 h-0.5 transition-all duration-300 ease-in-out group-hover:w-full group-hover:left-0"
                style={{ backgroundColor: blue }}
              ></span>
            </li>
          </ul>
          <span className="flex gap-2">
            <div
              className={`flex items-center gap-2 p-2 h-10  transition-all duration-300 ease-in-out hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none cursor-pointer ${isMobile ? 'border-3' : 'border-2'}`}
            >
              <IoSearchSharp size={20} className="text-black-800 shrink-0" />
              <input
                type="text"
                placeholder="SEARCH..."
                onKeyDown={(e) => e.key === 'Enter' && handleSearch(true)}
                className="hidden sm:block text-sm bg-transparent outline-none w-full placeholder:text-gray-400"
                style={styles.font}
              />
            </div>

            <button
              className={`flex items-center gap-2 p-2 h-10 bg-[#5b5fef] transition-all duration-300 ease-in-out hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:scale-90 active:shadow-none cursor-pointer ${isMobile ? 'border-3' : 'border-2'}`}
            >
              <MdOutlineShoppingCart size={20} className="text-white" />
            </button>
            {!isMobile && (
              <button
                onClick={handleAccountClick}
                className={`flex items-center gap-2 p-2 h-10 transition-all duration-300 ease-in-out hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:scale-90 active:shadow-none cursor-pointer ${isMobile ? 'border-3' : 'border-2'}`}
              >
                <IoPersonOutline size={20} className="text-black-800" />
              </button>
            )}
          </span>
        </header>
        <AccountModal
          isOpen={showAccountModal}
          onClose={() => setShowAccountModal(false)}
        />
      </main>
    </div>
  );
};

export default Navbar;
