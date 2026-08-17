import { useNavigate } from 'react-router-dom';
import { IoClose } from 'react-icons/io5';

export default function AccountModal({ isOpen, onClose }) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
      <div className="w-full max-w-sm bg-white border-4 border-black shadow-[8px_8px_0_#000] p-8 font-mono relative">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-6 right-6 hover:opacity-60 transition-opacity"
        >
          <IoClose size={22} />
        </button>

        <h2 className="text-2xl font-black tracking-tight mb-4">
          JOIN THE ARCHIVE
        </h2>

        <p className="text-sm text-gray-700 mb-6 leading-relaxed">
          Create an account to track orders, save favorites, and receive early
          access to drops.
        </p>

        <button
          onClick={() => {
            onClose();
            navigate('/signup');
          }}
          className="w-full bg-[#5b5fef] text-white font-black py-3 border-3 border-black shadow-[4px_4px_0_#000] hover:shadow-[2px_2px_0_#000] hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none active:translate-x-1 active:translate-y-1 transition-all mb-3"
        >
          CREATE ACCOUNT
        </button>

        <button
          onClick={() => {
            onClose();
            navigate('/login');
          }}
          className="w-full bg-white text-black font-black py-3 border-3 border-black shadow-[4px_4px_0_#000] hover:shadow-[2px_2px_0_#000] hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none active:translate-x-1 active:translate-y-1 transition-all mb-4"
        >
          LOG IN
        </button>

        <div className="text-center">
          <button
            onClick={onClose}
            className="text-sm font-bold underline hover:no-underline"
          >
            Continue as Guest →
          </button>
        </div>
      </div>
    </div>
  );
}
