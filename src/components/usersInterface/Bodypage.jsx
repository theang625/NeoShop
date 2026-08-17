import React from 'react';
import Navbar from './Navbar';

const products = [
  {
    tag: 'NEW',
    name: 'SNEAKERS',
    price: '$280.00',
    desc: 'A-01 Velocity Series. Engineered sole with structural TPU cage for maximum stability.',
    img: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80',
  },
  {
    tag: 'LIMITED',
    name: 'WATCHES',
    price: '$550.00',
    desc: 'Chrono-V. Matte black forged steel with sapphire crystal and primary purple accents.',
    img: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&q=80',
  },
  {
    tag: null,
    name: 'BAGS',
    price: '$190.00',
    desc: 'Modular Carry-All. 1000D Cordura construction with laser-cut MOLLE webbing.',
    img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
  },
  {
    tag: 'NEW',
    name: 'JACKETS',
    price: '$340.00',
    desc: 'Storm-Runner Shell. Waterproof ripstop nylon with sealed seams and magnetic vents.',
    img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
  },
  {
    tag: null,
    name: 'BACKPACKS',
    price: '$210.00',
    desc: 'Cargo-X Daypack. Hard-shell base panel with modular MOLLE straps and hidden laptop sleeve.',
    img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
  },
  {
    tag: 'LIMITED',
    name: 'SUNGLASSES',
    price: '$120.00',
    desc: 'Optic-9 Frame. CNC-milled aluminum arms with polarized smoke-tint lenses.',
    img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
  },
];

export default function PageBody() {
  return (
    <main className="bg-white text-black px-6 py-8 max-w-7xl mx-auto space-y-10 font-mono">
      {/* HERO */}
      <section className="border-4 border-black grid grid-cols-1 md:grid-cols-2">
        <div className="p-8 flex flex-col justify-center gap-4">
          <span className="inline-block w-fit bg-[#5b5fef] text-white text-xs font-bold px-3 py-1 tracking-wider">
            COLLECTION 2024.01
          </span>
          <h1 className="text-5xl font-black leading-none tracking-tight">
            NEW
            <br />
            SEASON
          </h1>
          <p className="text-sm leading-relaxed max-w-xs">
            Engineered for precision. Built for the streets. Our latest drop
            fuses brutalist structural integrity with high-performance
            aesthetics.
          </p>
          <button className="w-fit bg-[#5b5fef] text-white font-bold text-sm px-6 py-3 border-2 border-black shadow-[4px_4px_0_0_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
            SHOP NOW
          </button>
        </div>

        <div className="relative border-t-4 md:border-t-0 md:border-l-4 border-black overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1483721310020-03333e577078?w=800&q=80"
            alt="New season model"
            className="w-full h-full object-cover grayscale"
          />
          <span className="absolute top-5 left-4 bg-black text-white text-xl font-bold px-3 py-1 -rotate-5 shadow-[3px_3px_0_0_#E8E8E8] ">
            LIMITED DROP
          </span>
        </div>
      </section>

      {/* FEATURED ESSENTIALS */}
      <section>
        <div className="flex items-baseline justify-between border-b-4 border-black pb-2 mb-6">
          <h2 className="text-2xl font-black tracking-tight">
            FEATURED ESSENTIALS
          </h2>
          <span className="text-xs font-bold tracking-wider">
            CATEGORY VIEW / 03 ITEMS
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 hover:">
          {products.map((p) => (
            <div
              key={p.name}
              className="border-4 border-black shadow-[6px_6px_0_0_#000] flex flex-col"
            >
              <div className="relative border-b-4 border-black">
                {p.tag && (
                  <span className="absolute top-2 right-2 bg-black text-white text-[12px] font-bold px-2 py-1">
                    {p.tag}
                  </span>
                )}
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-40 object-cover"
                />
              </div>

              <div className="p-4 flex flex-col gap-2 flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-black text-sm tracking-wide">{p.name}</h3>
                  <span className="font-bold text-sm">{p.price}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed flex-1">
                  {p.desc}
                </p>
                <button className="mt-2 w-full flex items-center justify-between border-2 border-black px-3 py-2 text-xs font-bold hover:bg-black hover:text-white transition-colors">
                  VIEW PRODUCT
                  <span>&rarr;</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-[#5b5fef] text-white border-4 border-black p-10 text-center flex flex-col items-center gap-4">
        <h2 className="text-2xl font-black tracking-wide">STAY IN SYNC</h2>
        <p className="text-sm max-w-md">
          Join our technical briefing for early access to drops, archive sales,
          and collaborative releases.
        </p>
        <div className="flex flex-col sm:flex-row w-full max-w-md border-2 border-black">
          <input
            type="email"
            placeholder="ENTER_EMAIL_ADDRESS"
            className="flex-1 min-w-0 px-3 py-3 text-black bg-white text-xs placeholder-black-500 outline-none border-b-2 sm:border-b-0 sm:border-r-2 border-black"
          />
          <button
            className="bg-black text-white text-xs font-bold px-5 py-3 sm:py-0 tracking-wider
             transition-all duration-200 ease-in-out
             hover:bg-[#5b5fef] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
             active:scale-100 active:shadow-none"
          >
            SUBSCRIBE
          </button>
        </div>
        <span className="text-[10px] tracking-widest opacity-80">
          NO SPAM &nbsp;&bull;&nbsp; BI-WEEKLY DROPS
        </span>
      </section>
    </main>
  );
}
