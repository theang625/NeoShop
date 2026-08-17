import React from 'react';
import { IoClose, IoHeartOutline, IoHeart } from 'react-icons/io5';
import { MdOutlineShoppingCart } from 'react-icons/md';

export default function ItemsDetails({ product, isOpen, onClose, isFav, onToggleFav, onAddToCart }) {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4 py-6 font-mono">
      <div className="w-full max-w-2xl bg-white border-4 border-black shadow-[10px_10px_0_#000] p-6 sm:p-8 relative overflow-y-auto max-h-[90vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close detail modal"
          className="absolute top-4 right-4 bg-white p-2 border-2 border-black hover:bg-gray-100 transition-colors cursor-pointer z-10"
        >
          <IoClose size={20} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {/* Image Container */}
          <div className="relative border-4 border-black bg-gray-100">
            {product.tag && (
              <span className="absolute top-3 right-3 bg-black text-white text-xs font-bold px-2.5 py-1 z-10 shadow-[2px_2px_0_0_#fff]">
                {product.tag}
              </span>
            )}
            <button
              onClick={() => onToggleFav(product)}
              className={`absolute top-3 left-3 z-10 p-2 border-2 border-black transition-transform cursor-pointer shadow-[2px_2px_0_0_#000] active:scale-90 ${
                isFav ? 'bg-red-500 text-white' : 'bg-white text-black hover:bg-red-50'
              }`}
              title={isFav ? 'Remove from favourites' : 'Add to favourites'}
            >
              {isFav ? <IoHeart size={20} /> : <IoHeartOutline size={20} />}
            </button>
            <img
              src={product.img}
              alt={product.name}
              className="w-full h-64 sm:h-80 object-cover"
            />
          </div>

          {/* Details Content */}
          <div className="flex flex-col gap-4">
            <div>
              <span className="inline-block bg-[#5b5fef] text-white text-xs font-black px-2.5 py-1 mb-2 border border-black">
                {product.category || 'ARCHIVE ITEM'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                {product.name}
              </h2>
            </div>

            <div className="text-2xl font-black border-y-2 border-black border-dashed py-2">
              ${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}
            </div>

            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              {product.desc}
            </p>

            <div className="space-y-1 bg-gray-50 p-3 border-2 border-black text-xs">
              <p className="font-bold text-[10px] text-gray-500">SPECIFICATIONS</p>
              <p>• High-durability tactical construction</p>
              <p>• Engineered for daily street utility</p>
              <p>• Neo-Shop Limited Collection 2024</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => onAddToCart(product)}
                className="flex-1 bg-[#5b5fef] text-white font-black text-xs sm:text-sm py-3 px-4 border-2 border-black shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none active:translate-x-1 active:translate-y-1 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <MdOutlineShoppingCart size={18} />
                ADD TO CART
              </button>

              <button
                onClick={() => onToggleFav(product)}
                className={`py-3 px-4 border-2 border-black font-bold text-xs sm:text-sm shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none active:translate-x-1 active:translate-y-1 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  isFav ? 'bg-red-500 text-white' : 'bg-white text-black hover:bg-gray-100'
                }`}
              >
                {isFav ? <IoHeart size={18} /> : <IoHeartOutline size={18} />}
                {isFav ? 'FAVOURITED' : 'FAVOURITE'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
