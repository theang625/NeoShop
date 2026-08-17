import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t-4 border-black bg-white font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <span className="font-black text-sm tracking-wide">NEO-SHOP</span>

        <ul className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-bold tracking-wide">
          <li className="cursor-pointer hover:text-[#5b5fef] transition-colors">
            Terms
          </li>
          <li className="cursor-pointer hover:text-[#5b5fef] transition-colors">
            Privacy
          </li>
          <li className="cursor-pointer hover:text-[#5b5fef] transition-colors">
            Shipping
          </li>
          <li className="cursor-pointer hover:text-[#5b5fef] transition-colors">
            Returns
          </li>
        </ul>

        <span className="text-[10px] sm:text-xs text-gray-500 tracking-wide">
          &copy; 2024 NEO-SHOP, ENGINEERED FOR PRECISION
        </span>
      </div>
    </footer>
  );
}
