import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa6';
import { loginUser } from '../../utils/auth';

export default function LoginPage() {
  const navigate = useNavigate();
  const mono = `'JetBrains Mono', 'Courier New', monospace`;

  const styles = {
    font: {
      fontFamily: mono,
    },
  };

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!email || !password) {
      setError('Please enter both Email and Password.');
      return;
    }

    const result = loginUser(email, password);
    if (!result.success) {
      setError(result.error || 'Authentication failed.');
      return;
    }

    if (result.user.role === 'ADMIN') {
      setSuccessMsg('⚡ Authenticated as Admin! Redirecting to Control Center...');
      setTimeout(() => navigate('/admin'), 800);
    } else {
      setSuccessMsg('Welcome back! Redirecting to storefront...');
      setTimeout(() => navigate('/'), 600);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4"
      style={styles.font}
    >
      <div className="mb-6">
        <Link to="/" className="text-3xl font-black tracking-tight text-black">
          NEO-SHOP
        </Link>
      </div>

      <div className="w-full max-w-sm bg-white border-4 border-black shadow-[8px_8px_0_#000] p-8 space-y-6">
        <div className="text-center space-y-1">
          <h1 className="text-3xl font-black tracking-tight">LOGIN</h1>
          <p className="text-xs font-bold text-gray-500">Sign in to your Neo-Shop account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-xs font-bold tracking-wide">
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              id="email"
              placeholder="user@neoshop.io"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-2 border-black px-3 py-2.5 outline-none focus:shadow-[4px_4px_0_#000] transition-all text-xs font-bold"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="text-xs font-bold tracking-wide">
              PASSWORD
            </label>
            <div className="relative flex items-center">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border-2 border-black pl-3 pr-10 py-2.5 outline-none focus:shadow-[4px_4px_0_#000] transition-all text-xs font-bold"
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 flex items-center justify-center text-black"
              >
                {showPassword ? <FaRegEyeSlash size={18} /> : <FaRegEye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-100 border-2 border-red-600 text-red-700 text-xs font-black">
              ⚠️ {error}
            </div>
          )}

          {successMsg && (
            <div className="p-3 bg-emerald-100 border-2 border-emerald-600 text-emerald-800 text-xs font-black">
              {successMsg}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-[#5b5fef] text-white font-black py-3 border-2 border-black shadow-[4px_4px_0_#000] hover:bg-black transition-all cursor-pointer text-xs tracking-wider"
          >
            SIGN IN &rarr;
          </button>
        </form>

        <div className="text-center text-xs font-bold pt-2 border-t-2 border-black">
          Don't have an account?{' '}
          <Link to="/signup" className="text-[#5b5fef] underline font-black">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
