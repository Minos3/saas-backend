
import React, { useState } from 'react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('Admin');
  const [password, setPassword] = useState('123456');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mock authentication
    setTimeout(() => {
      onLogin({
        id: '1',
        username,
        role: '超级管理员',
        avatar: 'https://picsum.photos/100/100'
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 relative overflow-hidden grid-bg">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full animate-flow opacity-20 pointer-events-none bg-gradient-to-br from-blue-400 via-purple-500 to-emerald-400 blur-3xl"></div>
      
      {/* Floating Decorative Elements */}
      <div className="absolute top-[10%] left-[10%] w-64 h-64 bg-blue-400/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[10%] right-[10%] w-96 h-96 bg-emerald-400/20 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-10 w-full max-w-[1000px] flex flex-col md:flex-row bg-white/70 backdrop-blur-2xl rounded-[40px] shadow-2xl overflow-hidden border border-white/40">
        
        {/* Left Side: Illustration & Brand */}
        <div className="hidden md:flex flex-1 bg-gradient-to-br from-blue-600 to-blue-800 p-12 text-white relative overflow-hidden group">
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center shadow-xl group-hover:rotate-12 transition-transform">
                <i className="fa-solid fa-cloud text-blue-600 text-xl"></i>
              </div>
              <span className="text-xl font-black tracking-widest">SAAS CLOUD</span>
            </div>
            
            <div className="mt-auto space-y-6">
              <h2 className="text-4xl font-black leading-tight">
                数字化驱动<br /> 
                <span className="text-blue-300">商业未来</span>
              </h2>
              <p className="text-blue-100/70 text-sm leading-relaxed max-w-xs">
                专为中小企业打造的高性能、可扩展小程序电商管理系统。一站式解决商品、订单、营销等业务需求。
              </p>
              
              <div className="flex items-center gap-4 py-8">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map(i => (
                    <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * 123}`} className="w-10 h-10 rounded-full border-2 border-white bg-blue-400" alt="user" />
                  ))}
                </div>
                <p className="text-xs font-bold text-blue-200">已有 500+ 企业加入我们</p>
              </div>
            </div>
          </div>
          
          {/* Background Pattern */}
          <div className="absolute inset-0 grid-bg opacity-10"></div>
          <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        </div>

        {/* Right Side: Login Form */}
        <div className="flex-1 p-8 md:p-16 flex flex-col justify-center bg-white">
          <div className="mb-10">
            <h1 className="text-3xl font-black text-slate-800 mb-2">欢迎回来!</h1>
            <p className="text-slate-400 text-sm font-medium">请输入您的账号密码登录管理后台</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">用户名</label>
              <div className="relative">
                <i className="fa-solid fa-user absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"></i>
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-12 py-4 text-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 outline-none transition-all"
                  placeholder="请输入用户名"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">密码</label>
              <div className="relative">
                <i className="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"></i>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-12 py-4 text-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 outline-none transition-all"
                  placeholder="请输入密码"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between px-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 transition-all" />
                <span className="text-sm text-slate-500 group-hover:text-slate-700 transition-colors">记住我</span>
              </label>
              <button type="button" className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors">忘记密码?</button>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-2xl shadow-xl shadow-blue-100 transform active:scale-[0.98] transition-all flex items-center justify-center gap-3 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {loading ? (
                <>
                  <i className="fa-solid fa-circle-notch animate-spin"></i>
                  正在验证身份...
                </>
              ) : (
                <>
                  立即登录
                  <i className="fa-solid fa-arrow-right"></i>
                </>
              )}
            </button>
          </form>

          <div className="mt-12 text-center">
            <p className="text-xs text-slate-400 font-medium">还没有账号? <span className="text-blue-600 font-bold cursor-pointer hover:underline">联系商务开通 SAAS 权限</span></p>
          </div>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-slate-400 text-[10px] font-bold uppercase tracking-[4px]">
        &copy; 2024 SAAS Enterprise Management System. All Rights Reserved.
      </div>
    </div>
  );
};

export default Login;
