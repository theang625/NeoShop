import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  IoRocketOutline,
  IoShieldCheckmarkOutline,
  IoRefreshOutline,
  IoHeadsetOutline,
  IoLogoGithub,
  IoLogoTwitter,
  IoLogoDiscord,
  IoLogoInstagram,
  IoLogoLinkedin,
  IoMailOutline,
  IoCheckmarkCircle,
  IoArrowForward,
  IoLockClosedOutline,
} from 'react-icons/io5';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('PLEASE ENTER A VALID CYBER EMAIL ADDRESS.');
      return;
    }
    setError('');
    setSubscribed(true);
  };

  return (
    <footer className="border-t-4 border-black dark:border-gray-800 bg-white dark:bg-gray-950 text-black dark:text-white font-mono transition-colors">
      {/* 1. TRUST & FEATURES BANNER */}
      <div className="border-b-4 border-black dark:border-gray-800 bg-gray-50 dark:bg-gray-900/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-start gap-3 p-3 bg-white dark:bg-gray-800 border-2 border-black dark:border-gray-700 shadow-[3px_3px_0_0_#000] dark:shadow-[3px_3px_0_0_#333] transition-transform hover:-translate-y-0.5">
            <div className="p-2.5 bg-[#5b5fef] text-white border border-black dark:border-white shrink-0">
              <IoRocketOutline size={22} />
            </div>
            <div>
              <h4 className="font-black text-xs tracking-wider uppercase">GLOBAL EXPRESS SHIPPING</h4>
              <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 mt-0.5 leading-snug">
                Priority dispatch with live tracking worldwide.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-white dark:bg-gray-800 border-2 border-black dark:border-gray-700 shadow-[3px_3px_0_0_#000] dark:shadow-[3px_3px_0_0_#333] transition-transform hover:-translate-y-0.5">
            <div className="p-2.5 bg-[#5b5fef] text-white border border-black dark:border-white shrink-0">
              <IoShieldCheckmarkOutline size={22} />
            </div>
            <div>
              <h4 className="font-black text-xs tracking-wider uppercase">ENCRYPTED CHECKOUT</h4>
              <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 mt-0.5 leading-snug">
                256-bit SSL cyber protection on all orders.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-white dark:bg-gray-800 border-2 border-black dark:border-gray-700 shadow-[3px_3px_0_0_#000] dark:shadow-[3px_3px_0_0_#333] transition-transform hover:-translate-y-0.5">
            <div className="p-2.5 bg-[#5b5fef] text-white border border-black dark:border-white shrink-0">
              <IoRefreshOutline size={22} />
            </div>
            <div>
              <h4 className="font-black text-xs tracking-wider uppercase">30-DAY GUARANTEE</h4>
              <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 mt-0.5 leading-snug">
                Hassle-free cyber exchanges & quick refunds.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-white dark:bg-gray-800 border-2 border-black dark:border-gray-700 shadow-[3px_3px_0_0_#000] dark:shadow-[3px_3px_0_0_#333] transition-transform hover:-translate-y-0.5">
            <div className="p-2.5 bg-[#5b5fef] text-white border border-black dark:border-white shrink-0">
              <IoHeadsetOutline size={22} />
            </div>
            <div>
              <h4 className="font-black text-xs tracking-wider uppercase">24/7 CYBER SUPPORT</h4>
              <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 mt-0.5 leading-snug">
                Direct access to our tech support operators.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN FOOTER CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* BRAND COLUMN (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-black text-xl tracking-tighter bg-black dark:bg-white text-white dark:text-black px-2.5 py-1 border-2 border-black dark:border-white shadow-[3px_3px_0_0_#5b5fef]">
                NEO-SHOP
              </span>
              <span className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/40 px-2 py-0.5 text-[10px] font-black">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                ONLINE v2.4
              </span>
            </div>

            <p className="text-xs font-bold text-gray-600 dark:text-gray-400 leading-relaxed max-w-sm">
              Engineered for precision. High-performance tactical apparel, futuristic cyberwear, and cutting-edge digital lifestyle gear.
            </p>

            {/* Social Icons */}
            <div className="space-y-2 pt-1">
              <p className="text-[10px] font-black tracking-wider text-gray-500 dark:text-gray-400 uppercase">
                COMMUNITY & NETWORKS
              </p>
              <div className="flex items-center gap-2">
                {[
                  { icon: IoLogoGithub, href: 'https://github.com', label: 'GitHub' },
                  { icon: IoLogoTwitter, href: 'https://twitter.com', label: 'Twitter' },
                  { icon: IoLogoDiscord, href: 'https://discord.com', label: 'Discord' },
                  { icon: IoLogoInstagram, href: 'https://instagram.com', label: 'Instagram' },
                  { icon: IoLogoLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                ].map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <a
                      key={idx}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="w-8 h-8 flex items-center justify-center bg-white dark:bg-gray-800 text-black dark:text-white border-2 border-black dark:border-gray-700 shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#333] hover:bg-[#5b5fef] hover:text-white dark:hover:bg-[#5b5fef] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
                    >
                      <IconComp size={16} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* QUICK LINKS: CATALOG (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-black text-xs tracking-wider uppercase border-b-2 border-black dark:border-gray-700 pb-1.5 text-[#5b5fef] dark:text-purple-400">
              CATALOG
            </h3>
            <ul className="space-y-2 text-xs font-bold text-gray-700 dark:text-gray-300">
              <li>
                <Link to="/shop" className="hover:text-[#5b5fef] dark:hover:text-purple-400 transition-colors flex items-center gap-1">
                  <span>&rsaquo;</span> All Products
                </Link>
              </li>
              <li>
                <Link to="/shop?category=cyberwear" className="hover:text-[#5b5fef] dark:hover:text-purple-400 transition-colors flex items-center gap-1">
                  <span>&rsaquo;</span> Cyberwear
                </Link>
              </li>
              <li>
                <Link to="/shop?category=accessories" className="hover:text-[#5b5fef] dark:hover:text-purple-400 transition-colors flex items-center gap-1">
                  <span>&rsaquo;</span> Accessories
                </Link>
              </li>
              <li>
                <Link to="/shop?category=gadgets" className="hover:text-[#5b5fef] dark:hover:text-purple-400 transition-colors flex items-center gap-1">
                  <span>&rsaquo;</span> Tech Gadgets
                </Link>
              </li>
              <li>
                <Link to="/shop?sale=true" className="hover:text-red-500 transition-colors flex items-center gap-1">
                  <span>&rsaquo;</span> Sale Drops <span className="text-[9px] bg-red-600 text-white px-1 font-black">HOT</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* QUICK LINKS: SUPPORT (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-black text-xs tracking-wider uppercase border-b-2 border-black dark:border-gray-700 pb-1.5 text-[#5b5fef] dark:text-purple-400">
              SUPPORT
            </h3>
            <ul className="space-y-2 text-xs font-bold text-gray-700 dark:text-gray-300">
              <li>
                <span className="cursor-pointer hover:text-[#5b5fef] dark:hover:text-purple-400 transition-colors flex items-center gap-1">
                  <span>&rsaquo;</span> Order Tracking
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-[#5b5fef] dark:hover:text-purple-400 transition-colors flex items-center gap-1">
                  <span>&rsaquo;</span> Shipping Policy
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-[#5b5fef] dark:hover:text-purple-400 transition-colors flex items-center gap-1">
                  <span>&rsaquo;</span> Returns & Exchange
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-[#5b5fef] dark:hover:text-purple-400 transition-colors flex items-center gap-1">
                  <span>&rsaquo;</span> Size & Fit Guide
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-[#5b5fef] dark:hover:text-purple-400 transition-colors flex items-center gap-1">
                  <span>&rsaquo;</span> FAQs & Help Desk
                </span>
              </li>
            </ul>
          </div>

          {/* NEWSLETTER COLUMN (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <div className="bg-gray-100 dark:bg-gray-900 border-2 border-black dark:border-gray-700 p-4 shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#333] space-y-3">
              <div className="flex items-center gap-2">
                <IoMailOutline className="text-[#5b5fef] dark:text-purple-400" size={20} />
                <h3 className="font-black text-xs tracking-wider uppercase text-black dark:text-white">
                  JOIN THE CYBER CLUB
                </h3>
              </div>

              <p className="text-[11px] font-bold text-gray-600 dark:text-gray-400 leading-snug">
                Subscribe for exclusive drop alerts & instant <span className="text-[#5b5fef] dark:text-purple-400 font-black">15% OFF</span> promo code.
              </p>

              {subscribed ? (
                <div className="bg-emerald-500/15 border-2 border-emerald-500 p-3 text-emerald-700 dark:text-emerald-300 text-xs font-black space-y-1">
                  <div className="flex items-center gap-1.5">
                    <IoCheckmarkCircle size={18} className="text-emerald-500 shrink-0" />
                    <span>SUBSCRIBED SUCCESSFULLY!</span>
                  </div>
                  <p className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                    Use code <span className="underline">CYBERCLUB15</span> at checkout for 15% OFF.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ENTER YOUR EMAIL..."
                      className="flex-1 bg-white dark:bg-gray-800 border-2 border-black dark:border-gray-600 px-3 py-2 text-xs font-bold uppercase placeholder:text-gray-400 outline-none focus:border-[#5b5fef] transition-colors"
                    />
                    <button
                      type="submit"
                      className="bg-[#5b5fef] hover:bg-black dark:hover:bg-purple-600 text-white font-black text-xs px-4 py-2 border-2 border-black dark:border-white shadow-[2px_2px_0_0_#000] transition-all cursor-pointer flex items-center justify-center gap-1 shrink-0"
                    >
                      JOIN <IoArrowForward size={14} />
                    </button>
                  </div>
                  {error && (
                    <p className="text-[10px] font-black text-red-600 dark:text-red-400">{error}</p>
                  )}
                </form>
              )}

              <p className="text-[9px] font-bold text-gray-500 dark:text-gray-400 flex items-center gap-1">
                <IoLockClosedOutline size={12} /> Zero spam. Unsubscribe anytime with 1-click.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* 3. BOTTOM BAR */}
      <div className="border-t-2 border-black dark:border-gray-800 bg-gray-100 dark:bg-gray-900/60 py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          {/* Copyright */}
          <div className="text-xs font-bold text-gray-600 dark:text-gray-400 flex items-center gap-2 flex-wrap justify-center md:justify-start">
            <span>&copy; {new Date().getFullYear()} NEO-SHOP LOGISTICS CORP.</span>
            <span className="hidden sm:inline">&bull;</span>
            <span className="text-[11px]">ALL RIGHTS RESERVED</span>
          </div>

          {/* Payment Method Badges */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-[9px] font-black">
            {['VISA', 'MASTERCARD', 'APPLE PAY', 'GOOGLE PAY', 'CRYPTO', 'CYBERPAY'].map((pay, i) => (
              <span
                key={i}
                className="bg-white dark:bg-gray-800 border border-black dark:border-gray-700 px-2 py-0.5 text-gray-800 dark:text-gray-200 shadow-[1px_1px_0_0_#000] dark:shadow-[1px_1px_0_0_#444]"
              >
                {pay}
              </span>
            ))}
          </div>

          {/* Bottom Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-gray-600 dark:text-gray-400">
            <span className="cursor-pointer hover:text-[#5b5fef] dark:hover:text-purple-400 transition-colors">
              Terms
            </span>
            <span className="cursor-pointer hover:text-[#5b5fef] dark:hover:text-purple-400 transition-colors">
              Privacy
            </span>
            <span className="cursor-pointer hover:text-[#5b5fef] dark:hover:text-purple-400 transition-colors">
              Cookies
            </span>
            <span className="cursor-pointer hover:text-[#5b5fef] dark:hover:text-purple-400 transition-colors">
              Security
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
