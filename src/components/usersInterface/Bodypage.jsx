import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { IoHeartOutline, IoHeart } from 'react-icons/io5';
import { getFavourites, toggleFavourite } from '../../utils/favourites';
import { addToCart } from '../../utils/cart';

const products = [
  {
    id: 1,
    tag: 'NEW',
    name: 'SNEAKERS',
    price: '$280.00',
    desc: 'A-01 Velocity Series. Engineered sole with structural TPU cage for maximum stability.',
    img: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80',
  },
  {
    id: 2,
    tag: 'LIMITED',
    name: 'WATCHES',
    price: '$550.00',
    desc: 'Chrono-V. Matte black forged steel with sapphire crystal and primary purple accents.',
    img: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&q=80',
  },
  {
    id: 3,
    tag: null,
    name: 'BAGS',
    price: '$190.00',
    desc: 'Modular Carry-All. 1000D Cordura construction with laser-cut MOLLE webbing.',
    img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
  },
  {
    id: 4,
    tag: 'NEW',
    name: 'JACKETS',
    price: '$340.00',
    desc: 'Storm-Runner Shell. Waterproof ripstop nylon with sealed seams and magnetic vents.',
    img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
  },
  {
    id: 5,
    tag: null,
    name: 'BACKPACKS',
    price: '$210.00',
    desc: 'Cargo-X Daypack. Hard-shell base panel with modular MOLLE straps and hidden laptop sleeve.',
    img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
  },
  {
    id: 6,
    tag: 'LIMITED',
    name: 'SUNGLASSES',
    price: '$120.00',
    desc: 'Optic-9 Frame. CNC-milled aluminum arms with polarized smoke-tint lenses.',
    img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
  },
];

export default function PageBody() {
  const navigate = useNavigate();
  const [favourites, setFavourites] = useState(getFavourites());
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    const handleFavUpdate = () => {
      setFavourites(getFavourites());
    };
    window.addEventListener('favouritesUpdated', handleFavUpdate);
    window.addEventListener('storage', handleFavUpdate);
    return () => {
      window.removeEventListener('favouritesUpdated', handleFavUpdate);
      window.removeEventListener('storage', handleFavUpdate);
    };
  }, []);

  const handleToggleFav = (product) => {
    const updated = toggleFavourite(product.id);
    setFavourites(updated);
    const isFavNow = updated.includes(product.id);
    setToastMessage(
      isFavNow
        ? `SAVED TO FAVOURITES: ${product.name}`
        : `REMOVED FROM FAVOURITES: ${product.name}`
    );
    setTimeout(() => setToastMessage(null), 2500);
  };

  return (
    <main className="bg-white text-black px-4 sm:px-6 py-6 sm:py-8 max-w-7xl mx-auto space-y-8 sm:space-y-10 font-mono">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-4 sm:right-6 z-50 bg-[#5b5fef] text-white border-3 border-black p-3.5 sm:p-4 shadow-[6px_6px_0_0_#000] animate-bounce max-w-[90vw] sm:max-w-sm">
          <p className="font-bold text-xs sm:text-sm">{toastMessage}</p>
        </div>
      )}

      {/* HERO */}
      <section className="border-4 border-black grid grid-cols-1 md:grid-cols-2">
        <div className="p-5 sm:p-8 flex flex-col justify-center gap-4">
          <span className="inline-block w-fit bg-[#5b5fef] text-white text-[10px] sm:text-xs font-bold px-3 py-1 tracking-wider">
            COLLECTION 2024.01
          </span>
          <h1 className="text-3xl sm:text-5xl font-black leading-none tracking-tight">
            NEW
            <br />
            SEASON
          </h1>
          <p className="text-xs sm:text-sm leading-relaxed max-w-xs">
            Engineered for precision. Built for the streets. Our latest drop
            fuses brutalist structural integrity with high-performance
            aesthetics.
          </p>
          <button
            onClick={() => navigate('/shop')}
            className="w-fit bg-[#5b5fef] text-white font-bold text-sm px-6 py-3 border-2 border-black shadow-[4px_4px_0_0_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all cursor-pointer"
          >
            SHOP NOW
          </button>
        </div>

        <div className="relative border-t-4 md:border-t-0 md:border-l-4 border-black overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1483721310020-03333e577078?w=800&q=80"
            alt="New season model"
            className="w-full h-full object-cover grayscale"
          />
          <span className="absolute top-5 left-4 bg-black text-white text-xl font-bold px-3 py-1 -rotate-5 shadow-[3px_3px_0_0_#E8E8E8]">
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
            CATEGORY VIEW / 06 ITEMS
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p) => {
            const isFav = favourites.includes(p.id);
            return (
              <div
                key={p.name}
                className="border-4 border-black shadow-[6px_6px_0_0_#000] flex flex-col relative bg-white hover:-translate-y-1 transition-transform"
              >
                <div className="relative border-b-4 border-black">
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
                    <span className="absolute top-2 right-2 bg-black text-white text-[12px] font-bold px-2 py-1 z-10">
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
                    <h3 className="font-black text-sm tracking-wide">
                      {p.name}
                    </h3>
                    <span className="font-bold text-sm">{p.price}</span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed flex-1">
                    {p.desc}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t-2 border-black border-dashed mt-2">
                    <button
                      onClick={() => {
                        addToCart(p);
                        setToastMessage(`ADDED TO CART: ${p.name}`);
                        setTimeout(() => setToastMessage(null), 2500);
                      }}
                      className="w-full bg-[#5b5fef] text-white text-xs font-bold py-2 border-2 border-black shadow-[3px_3px_0_0_#000] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer"
                    >
                      + ADD TO CART
                    </button>
                  </div>
                  <button
                    onClick={() => navigate('/shop')}
                    className="mt-1 w-full flex items-center justify-between border-2 border-black px-3 py-1.5 text-[11px] font-bold bg-gray-50 hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    VIEW PRODUCT
                    <span>&rarr;</span>
                  </button>
                </div>
              </div>
            );
          })}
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
            className="flex-1 min-w-0 px-3 py-3 text-black bg-white text-xs placeholder:text-gray-500 outline-none border-b-2 sm:border-b-0 sm:border-r-2 border-black"
          />
          <button
            className="bg-black text-white text-xs font-bold px-5 py-3 sm:py-0 tracking-wider
             transition-all duration-200 ease-in-out
             hover:bg-[#5b5fef] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
             active:scale-100 active:shadow-none cursor-pointer"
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
