import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const DEMO_USERS = [
  { role: 'HOST',                 username: 'host_user',       color: 'bg-purple-100 text-purple-700 border-purple-200' },
  { role: 'ADMIN',                username: 'admin_user',      color: 'bg-blue-100 text-blue-700 border-blue-200' },
  { role: 'ENGINEER',             username: 'engineer_user',   color: 'bg-green-100 text-green-700 border-green-200' },
  { role: 'SALES EXECUTIVE',      username: 'sales_exec',      color: 'bg-orange-100 text-orange-700 border-orange-200' },
  { role: 'ACCOUNTANT',           username: 'accountant_user', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  { role: 'COMPANY ACCESS',       username: 'samsung_access',  color: 'bg-cyan-100 text-cyan-700 border-cyan-200' },
];

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const success = await login(username, password);
    setIsLoading(false);
    if (success) navigate('/');
  };

  const fillCredentials = (u) => {
    setUsername(u);
    setPassword('password123');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-md space-y-5">

        {/* Demo credentials card */}
        <div className="bg-white rounded-xl shadow-lg p-5 border border-dashed border-blue-300">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-base">🎯</span>
            <p className="text-sm font-bold text-blue-700">Demo — click any role to auto-fill</p>
            <span className="ml-auto text-xs text-gray-400 font-mono">pwd: password123</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {DEMO_USERS.map(({ role, username: u, color }) => (
              <button
                key={u}
                type="button"
                onClick={() => fillCredentials(u)}
                className={`flex flex-col items-start px-3 py-2 rounded-lg border text-left transition hover:opacity-80 active:scale-95 ${color}`}
              >
                <span className="text-xs font-bold tracking-wide">{role}</span>
                <span className="text-xs font-mono opacity-75">{u}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Login form */}
        <div className="bg-white rounded-xl shadow-lg p-8 space-y-6">
          <div>
            <h1 className="text-3xl font-extrabold text-center text-blue-600">CallFlow</h1>
            <p className="mt-1 text-center text-sm text-gray-500">Call Management System</p>
          </div>
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-bold text-gray-700 tracking-wide">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full text-base py-2 border-b border-gray-300 focus:outline-none focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="text-sm font-bold text-gray-700 tracking-wide">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full text-base py-2 border-b border-gray-300 focus:outline-none focus:border-blue-500"
                required
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 text-lg font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400"
            >
              {isLoading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Login;