import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa6';

export default function Register() {
  const navigate = useNavigate();

  const mono = `'JetBrains Mono', 'Courier New', monospace`;

  const styles = {
    font: {
      fontFamily: mono,
    },
  };

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!firstName || !lastName || !email || !password) {
      setError('Please fill in all fields');
      return;
    }

    const userData = {
      firstName,
      lastName,
      email,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem('user', JSON.stringify(userData));
    setError('');

    navigate('/');
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-gray-100 font-mono px-4 py-8"
      style={styles.font}
    >
      <div className="mb-6">
        <Link to="/" className="text-3xl font-black tracking-tight text-black">
          NEO-SHOP
        </Link>
      </div>

      <div className="w-full max-w-sm bg-white border-4 border-black shadow-[8px_8px_0_#000] p-8">
        <h1 className="flex justify-center text-3xl font-black mb-6 tracking-tight">
          CREATE ACCOUNT
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="first-name"
              className="text-xs font-bold tracking-wide"
            >
              FIRST NAME
            </label>
            <input
              type="text"
              id="first-name"
              placeholder="Enter your first name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="border-2 border-black px-3 py-2.5 outline-none focus:shadow-[4px_4px_0_#000] transition-all"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="last-name"
              className="text-xs font-bold tracking-wide"
            >
              LAST NAME
            </label>
            <input
              type="text"
              id="last-name"
              placeholder="Enter your last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="border-2 border-black px-3 py-2.5 outline-none focus:shadow-[4px_4px_0_#000] transition-all"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-xs font-bold tracking-wide">
              EMAIL
            </label>
            <input
              type="email"
              id="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-2 border-black px-3 py-2.5 outline-none focus:shadow-[4px_4px_0_#000] transition-all"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="password"
              className="text-xs font-bold tracking-wide"
            >
              PASSWORD
            </label>
            <div className="relative flex items-center">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border-2 border-black pl-3 pr-10 py-2.5 outline-none focus:shadow-[4px_4px_0_#000] transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 flex items-center justify-center text-black transition-colors"
              >
                {showPassword ? (
                  <FaRegEyeSlash size={18} />
                ) : (
                  <FaRegEye size={18} />
                )}
              </button>
            </div>
          </div>
          {error && (
            <p className="text-sm font-bold text-red-600 border-2 border-red-600 bg-red-50 px-3 py-2">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="w-full bg-[#5b5fef] text-white font-black py-3 border-2 border-black shadow-[4px_4px_0_#000] hover:shadow-[2px_2px_0_#000] hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none active:translate-x-1 active:translate-y-1 transition-all cursor-pointer"
          >
            SIGN UP
          </button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-0.5 bg-black" />
          <span className="text-xs font-bold">OR</span>
          <div className="flex-1 h-0.5 bg-black" />
        </div>

        <div className="flex gap-3 justify-center">
          {['G', 'F', 'X'].map((letter) => (
            <div
              key={letter}
              className="w-12 h-12 flex items-center justify-center border-2 border-black font-black text-lg cursor-pointer hover:bg-black hover:text-white transition-colors"
            >
              {letter}
            </div>
          ))}
        </div>

        <div className="text-center text-sm mt-6">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-bold text-[#5b5fef] hover:underline"
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}

