
import React, { useState } from 'react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulation of login
    setTimeout(() => {
      onLogin();
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-third p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-fadeIn">
        <div className="bg-main p-10 flex flex-col items-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <img src="https://ro-s.net/img/logo.png" alt="Logo" className="w-24 mb-6 relative z-10" />
          <h2 className="text-3xl font-bold relative z-10">تسجيل الدخول</h2>
          <p className="text-white/70 mt-2 relative z-10">مرحباً بك في نظام الإدارة الذكي</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-10 space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">البريد الإلكتروني</label>
            <div className="relative">
              <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-300"></i>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-0 rounded-2xl outline-none ring-2 ring-transparent focus:ring-main transition-all"
                placeholder="admin@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">كلمة المرور</label>
            <div className="relative">
              <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-300"></i>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-0 rounded-2xl outline-none ring-2 ring-transparent focus:ring-main transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="accent-main" />
              <span className="text-gray-500">تذكرني</span>
            </label>
            <a href="#" className="text-main font-bold hover:underline">نسيت كلمة المرور؟</a>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-main text-white py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl active:scale-95 transition-all flex items-center justify-center"
          >
            {loading ? (
              <i className="fas fa-circle-notch fa-spin text-2xl"></i>
            ) : (
              'دخول للنظام'
            )}
          </button>
        </form>
      </div>
      
      <p className="mt-8 text-gray-400 text-sm">© 2023 جميع الحقوق محفوظة لنظام إدارة الطلاب</p>
    </div>
  );
};

export default Login;
