
import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { MENU_CONFIG, COLORS } from '../constants';
import { MenuItem } from '../types';

interface SidebarProps {
  collapsed: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  const toggleMenu = (id: string) => {
    setExpandedMenus(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const renderMenuItem = (item: MenuItem, isSub = false) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedMenus.includes(item.id);
    const isActive = location.pathname === item.path || (hasChildren && location.pathname.startsWith(item.path));

    if (hasChildren) {
      return (
        <div key={item.id} className="mb-1">
          <button
            onClick={() => toggleMenu(item.id)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group
              ${isActive ? 'bg-blue-50 text-blue-600' : 'hover:bg-slate-50 text-slate-600'}
            `}
          >
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all
                ${isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-100 text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-500'}
              `}>
                <i className={`fa-solid ${item.icon} ${collapsed ? 'text-lg' : 'text-sm'}`}></i>
              </div>
              {!collapsed && <span className="text-sm font-semibold tracking-wide">{item.label}</span>}
            </div>
            {!collapsed && (
              <i className={`fa-solid fa-chevron-right text-[10px] transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}></i>
            )}
          </button>
          
          {!collapsed && isExpanded && (
            <div className="mt-1 ml-4 border-l border-slate-100 pl-2 flex flex-col gap-1 overflow-hidden animate-in slide-in-from-top-2 duration-300">
              {item.children.map(child => (
                <NavLink
                  key={child.id}
                  to={child.path}
                  className={({ isActive }) => `
                    flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all
                    ${isActive ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-500 hover:text-blue-500 hover:bg-slate-50'}
                  `}
                >
                  <i className={`fa-solid ${child.icon} text-[10px]`}></i>
                  <span>{child.label}</span>
                </NavLink>
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <NavLink
        key={item.id}
        to={item.path}
        className={({ isActive }) => `
          flex items-center gap-3 px-4 py-3 rounded-xl transition-all mb-1 group
          ${isActive ? 'bg-blue-600 text-white shadow-xl shadow-blue-200' : 'hover:bg-blue-50 text-slate-600 hover:text-blue-600'}
        `}
      >
        <div className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all
          ${location.pathname === item.path ? 'bg-white/20' : 'bg-slate-100 text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-500'}
        `}>
          <i className={`fa-solid ${item.icon} ${collapsed ? 'text-lg' : 'text-sm'}`}></i>
        </div>
        {!collapsed && <span className="text-sm font-semibold tracking-wide">{item.label}</span>}
      </NavLink>
    );
  };

  return (
    <div className={`h-screen flex flex-col bg-white border-r border-slate-200 transition-all duration-300 z-20 shadow-sm ${collapsed ? 'w-20' : 'w-64'}`}>
      {/* Brand */}
      <div className="h-16 flex items-center px-6 gap-3 border-b border-slate-100">
        <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200 flex-shrink-0 animate-pulse">
          <i className="fa-solid fa-cloud text-white text-xs"></i>
        </div>
        {!collapsed && (
          <div className="overflow-hidden whitespace-nowrap">
            <h1 className="text-sm font-black text-slate-800 tracking-tight">SAAS ECOMMERCE</h1>
            <p className="text-[10px] text-blue-500 font-bold uppercase tracking-[2px]">Admin Portal</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 sidebar-scroll">
        {!collapsed && <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-2">主菜单</p>}
        {MENU_CONFIG.map(item => renderMenuItem(item))}
      </div>
    </div>
  );
};

export default Sidebar;
