import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  IoShieldCheckmarkOutline,
  IoHardwareChipOutline,
  IoFlashOutline,
  IoEarthOutline,
  IoChevronDown,
  IoChevronUp,
  IoArrowForward,
} from 'react-icons/io5';

export default function About() {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: 'WHAT MAKES NEO-SHOP GEAR DIFFERENT FROM REGULAR APPAREL?',
      a: 'Every Neo-Shop product is engineered using tactical ballistic textiles, laser-cut modular attachments, TPU structural reinforcement, and weather-resistant sealed seams built for severe urban conditions.',
    },
    {
      q: 'HOW DOES THE INSTANT EXPRESS SHIPPING WORK?',
      a: 'Orders placed before 14:00 GMT are dispatched same-day via our global priority logistics web. We provide direct satellite tracking and signature confirmation on all high-value items.',
    },
    {
      q: 'CAN I RETURN OR EXCHANGE AN ITEM IF IT DOES NOT FIT?',
      a: 'Yes, we offer a hassle-free 30-day return policy. Items must be in original condition with all security tags intact.',
    },
    {
      q: 'ARE THE WATCHES AND TECH ACCESSORIES COVERED BY WARRANTY?',
      a: 'All Neo-Shop chronographs, optics, and tech carry-all modules come backed by our 2-Year Precision Hardware Warranty against mechanical or structural defects.',
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen font-mono text-black">
      {/* HERO SECTION */}
      <section className="bg-black text-white border-b-4 border-black py-16 px-4 sm:px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#5b5fef] text-white text-xs font-black px-3 py-1 border border-white">
            <IoHardwareChipOutline size={16} /> NEO-MANIFESTO 2026
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight max-w-4xl">
            PIONEERING THE NEXT WAVE OF URBAN TACTICAL GEAR & TECHWEAR.
          </h1>

          <p className="text-gray-300 text-sm sm:text-base max-w-2xl font-bold leading-relaxed">
            Neo-Shop was born out of a relentless ambition to merge cyberpunk aesthetics with military-grade functional durability. We don't just sell apparel; we craft modular urban equipment for the modern digital nomad.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              to="/shop"
              className="bg-white text-black font-black text-xs sm:text-sm px-6 py-3.5 border-2 border-white hover:bg-[#5b5fef] hover:text-white transition-all shadow-[4px_4px_0_0_#5b5fef] flex items-center gap-2"
            >
              EXPLORE CATALOG <IoArrowForward />
            </Link>
            <a
              href="#mission"
              className="bg-transparent text-white font-black text-xs sm:text-sm px-6 py-3.5 border-2 border-white hover:bg-gray-900 transition-all"
            >
              OUR MISSION
            </a>
          </div>
        </div>
      </section>

      {/* STATS COUNTER BAR */}
      <section className="bg-[#5b5fef] text-white border-b-4 border-black py-8 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="border-r-2 border-black/30 last:border-r-0 p-2">
            <p className="text-3xl sm:text-4xl font-black">120K+</p>
            <p className="text-xs font-bold tracking-wider mt-1 text-purple-200">TACTICAL GEAR SHIPPED</p>
          </div>
          <div className="border-r-2 border-black/30 last:border-r-0 p-2">
            <p className="text-3xl sm:text-4xl font-black">54</p>
            <p className="text-xs font-bold tracking-wider mt-1 text-purple-200">GLOBAL DESTINATIONS</p>
          </div>
          <div className="border-r-2 border-black/30 last:border-r-0 p-2">
            <p className="text-3xl sm:text-4xl font-black">99.8%</p>
            <p className="text-xs font-bold tracking-wider mt-1 text-purple-200">SATISFACTION RATING</p>
          </div>
          <div className="p-2">
            <p className="text-3xl sm:text-4xl font-black">24/7</p>
            <p className="text-xs font-bold tracking-wider mt-1 text-purple-200">DIRECT DISPATCH LOGISTICS</p>
          </div>
        </div>
      </section>

      {/* MISSION & VALUES */}
      <section id="mission" className="max-w-7xl mx-auto py-16 px-4 sm:px-6 space-y-10">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-black bg-black text-white px-3 py-1">CORE PILLARS</span>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight">ENGINEERED FOR THE UNCOMPROMISING</h2>
          <p className="text-xs sm:text-sm font-bold text-gray-600">
            Four foundational principles that govern every stitch, buckle, and material choice.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white border-3 border-black p-6 shadow-[6px_6px_0_0_#000] hover:-translate-y-1 transition-transform space-y-3">
            <div className="w-12 h-12 bg-black text-white flex items-center justify-center border-2 border-black text-xl">
              <IoShieldCheckmarkOutline />
            </div>
            <h3 className="text-base font-black">TACTICAL FABRICATION</h3>
            <p className="text-xs font-bold text-gray-600 leading-relaxed">
              We utilize 1000D Cordura, Ripstop Nylon, and CNC-milled aluminum hardware built for weather resistance and anti-abrasion longevity.
            </p>
          </div>

          <div className="bg-white border-3 border-black p-6 shadow-[6px_6px_0_0_#000] hover:-translate-y-1 transition-transform space-y-3">
            <div className="w-12 h-12 bg-[#5b5fef] text-white flex items-center justify-center border-2 border-black text-xl">
              <IoHardwareChipOutline />
            </div>
            <h3 className="text-base font-black">MODULAR UTILITY</h3>
            <p className="text-xs font-bold text-gray-600 leading-relaxed">
              Equipped with laser-cut MOLLE webbing and magnetic quick-release buckles for custom adaptability across all environments.
            </p>
          </div>

          <div className="bg-white border-3 border-black p-6 shadow-[6px_6px_0_0_#000] hover:-translate-y-1 transition-transform space-y-3">
            <div className="w-12 h-12 bg-purple-600 text-white flex items-center justify-center border-2 border-black text-xl">
              <IoFlashOutline />
            </div>
            <h3 className="text-base font-black">HIGH-SPEED LOGISTICS</h3>
            <p className="text-xs font-bold text-gray-600 leading-relaxed">
              Automated fulfillment hubs and direct express routes ensure your gear arrives ready for deployment in record time.
            </p>
          </div>

          <div className="bg-white border-3 border-black p-6 shadow-[6px_6px_0_0_#000] hover:-translate-y-1 transition-transform space-y-3">
            <div className="w-12 h-12 bg-emerald-600 text-white flex items-center justify-center border-2 border-black text-xl">
              <IoEarthOutline />
            </div>
            <h3 className="text-base font-black">RESPONSIBLE CRAFT</h3>
            <p className="text-xs font-bold text-gray-600 leading-relaxed">
              Ethically sourced materials, recycled technical yarns, and plastic-free packaging designed for minimum ecological impact.
            </p>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="bg-white border-y-4 border-black py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs font-black bg-purple-600 text-white px-3 py-1">CHRONOLOGY</span>
            <h2 className="text-2xl sm:text-4xl font-black">THE NEO-SHOP CHRONICLES</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            <div className="border-3 border-black p-5 bg-gray-50 shadow-[5px_5px_0_0_#000] space-y-2">
              <span className="text-xs font-black bg-black text-white px-2 py-0.5">2023.01</span>
              <h4 className="font-black text-sm">GENESIS PROTOCOL</h4>
              <p className="text-xs font-bold text-gray-600">
                Launched first limited batch of 500 A-01 Velocity Sneakers in Neo Tokyo studio.
              </p>
            </div>

            <div className="border-3 border-black p-5 bg-gray-50 shadow-[5px_5px_0_0_#000] space-y-2">
              <span className="text-xs font-black bg-[#5b5fef] text-white px-2 py-0.5">2024.06</span>
              <h4 className="font-black text-sm">CHRONO-V RELEASE</h4>
              <p className="text-xs font-bold text-gray-600">
                Introduced precision chronographs and optical CNC milled eyewear line.
              </p>
            </div>

            <div className="border-3 border-black p-5 bg-gray-50 shadow-[5px_5px_0_0_#000] space-y-2">
              <span className="text-xs font-black bg-purple-600 text-white px-2 py-0.5">2025.03</span>
              <h4 className="font-black text-sm">MODULAR CARRY-ALL</h4>
              <p className="text-xs font-bold text-gray-600">
                Expanded into tactical bags & stormproof outerwear with international shipping hubs.
              </p>
            </div>

            <div className="border-3 border-black p-5 bg-gray-50 shadow-[5px_5px_0_0_#000] space-y-2">
              <span className="text-xs font-black bg-emerald-600 text-white px-2 py-0.5">2026.PRESENT</span>
              <h4 className="font-black text-sm">NEO-SYSTEM V2.4</h4>
              <p className="text-xs font-bold text-gray-600">
                Full e-commerce platform upgrade with live admin controls & express checkout.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="max-w-4xl mx-auto py-16 px-4 sm:px-6 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-black bg-black text-white px-3 py-1">FAQ</span>
          <h2 className="text-2xl sm:text-4xl font-black">FREQUENTLY ASKED QUESTIONS</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border-3 border-black bg-white shadow-[5px_5px_0_0_#000] overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex justify-between items-center p-4 text-left font-black text-xs sm:text-sm hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? <IoChevronUp size={20} /> : <IoChevronDown size={20} />}
              </button>

              {openFaq === idx && (
                <div className="p-4 border-t-2 border-black bg-gray-50 text-xs font-bold text-gray-700 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER CALL TO ACTION */}
      <section className="bg-black text-white py-12 px-4 text-center border-t-4 border-black space-y-4">
        <h3 className="text-2xl sm:text-3xl font-black">READY TO UPGRADE YOUR GEAR?</h3>
        <p className="text-xs sm:text-sm font-bold text-gray-400 max-w-md mx-auto">
          Join thousands of urban explorers equipping themselves with Neo-Shop tactical apparel.
        </p>
        <div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#5b5fef] text-white font-black text-xs sm:text-sm px-8 py-4 border-2 border-white hover:bg-white hover:text-black transition-all shadow-[4px_4px_0_0_#fff]"
          >
            BROWSE THE STORE <IoArrowForward />
          </Link>
        </div>
      </section>
    </div>
  );
}
