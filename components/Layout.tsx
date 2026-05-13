
import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Sidebar from './Sidebar';
import { User } from '../types';
import { COLORS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="flex h-screen w-full bg-slate-50">
      {/* Sidebar */}
      <Sidebar collapsed={collapsed} />

      {/* Main Content */}
      <div className={`flex flex-col flex-1 transition-all duration-300 overflow-hidden`}>
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setCollapsed(!collapsed)}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-500"
            >
              <i className={`fa-solid ${collapsed ? 'fa-indent' : 'fa-outdent'} text-lg`}></i>
            </button>
            <nav className="text-sm font-medium text-slate-400">
              <span className="hover:text-blue-600 transition-colors cursor-pointer" onClick={() => navigate('/')}>首页</span>
              {location.pathname !== '/' && (
                <>
                  <span className="mx-2">/</span>
                  <span className="text-slate-800 capitalize">
                    {location.pathname.split('/').filter(Boolean).join(' / ')}
                  </span>
                </>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-6">
            {/* Global Search */}
            <div className="hidden md:flex items-center bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200 focus-within:border-blue-400 focus-within:bg-white transition-all">
              <i className="fa-solid fa-magnifying-glass text-slate-400 text-xs mr-2"></i>
              <input 
                type="text" 
                placeholder="搜索功能/订单/商品..." 
                className="bg-transparent border-none outline-none text-sm w-48"
              />
            </div>

            {/* Notifications */}
            <div className="relative cursor-pointer hover:bg-slate-100 p-2 rounded-full transition-colors group">
              <i className="fa-regular fa-bell text-slate-600 text-lg"></i>
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white group-hover:scale-110 transition-transform"></span>
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-3 border-l border-slate-200 pl-6 group relative">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800 leading-tight">{user?.username || '管理员'}</p>
                <p className="text-[10px] font-semibold text-blue-500 uppercase tracking-wider">{user?.role || '系统管理员'}</p>
              </div>
              <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.username}`} 
                className="w-10 h-10 rounded-xl bg-blue-100 border border-slate-200 cursor-pointer hover:shadow-md transition-all"
                alt="Avatar"
              />
              
              {/* Dropdown Placeholder */}
              <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <div className="px-4 py-2 border-b border-slate-100">
                  <p className="text-xs text-slate-400">账户管理</p>
                </div>
                <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2">
                  <i className="fa-regular fa-circle-user text-blue-500"></i> 个人信息
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2">
                  <i className="fa-solid fa-key text-blue-500"></i> 修改密码
                </button>
                <div className="border-t border-slate-100 mt-2">
                  <button 
                    onClick={onLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 flex items-center gap-2"
                  >
                    <i className="fa-solid fa-arrow-right-from-bracket"></i> 退出登录
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-6 scroll-smooth">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
