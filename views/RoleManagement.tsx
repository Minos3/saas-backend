
import React, { useState } from 'react';

interface Permission {
  id: string;
  label: string;
  view: boolean;
  edit: boolean;
}

interface Role {
  id: string;
  name: string;
  code: string;
  count: number;
  status: boolean;
  createdAt: string;
  permissions: string[]; // 格式: "page:view", "page:edit"
}

const PAGE_MODULES = [
  { id: 'home', label: '首页概览' },
  { id: 'system', label: '系统管理' },
  { id: 'index-mgr', label: '首页配置' },
  { id: 'orders', label: '订单管理' },
  { id: 'products', label: '商品管理' },
  { id: 'cards', label: '制卡管理' },
  { id: 'supplier', label: '对账管理' }
];

const RoleManagement: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [roles, setRoles] = useState<Role[]>([
    { id: '1', name: '超级管理员', code: 'admin', count: 2, status: true, createdAt: '2024-01-01', permissions: PAGE_MODULES.flatMap(m => [`${m.id}:view`, `${m.id}:edit`]) },
    { id: '2', name: '运营专员', code: 'operator', count: 15, status: true, createdAt: '2024-02-15', permissions: ['home:view', 'orders:view', 'orders:edit', 'products:view'] },
    { id: '3', name: '财务对账', code: 'finance', count: 3, status: true, createdAt: '2024-03-20', permissions: ['home:view', 'supplier:view', 'supplier:edit'] },
  ]);

  const openModal = (role?: Role) => {
    setEditingRole(role || null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingRole(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* 头部 */}
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
            <span className="w-2 h-8 bg-blue-600 rounded-full"></span>
            角色管理
          </h2>
          <p className="text-slate-500 text-sm mt-1 font-medium">定义系统访问权限模型，分配不同职能部门的页面操作颗粒度。</p>
        </div>
        <button 
          onClick={() => openModal()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-blue-100 transition-all active:scale-95"
        >
          <i className="fa-solid fa-plus"></i> 新增系统角色
        </button>
      </div>

      {/* 角色列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map(role => (
          <div key={role.id} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group overflow-hidden relative">
            <div className={`absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full opacity-5 ${role.code === 'admin' ? 'bg-blue-600' : 'bg-slate-400'}`}></div>
            
            <div className="flex justify-between items-start mb-6 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-50 transition-all">
                <i className={`fa-solid ${role.code === 'admin' ? 'fa-user-secret' : 'fa-user-tag'} text-xl`}></i>
              </div>
              <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase ${role.status ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                {role.status ? '使用中' : '已禁用'}
              </span>
            </div>

            <div className="space-y-1 mb-6 relative z-10">
              <h3 className="text-lg font-black text-slate-800">{role.name}</h3>
              <p className="text-xs font-bold text-blue-500 uppercase tracking-widest">{role.code}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-50 mb-6 relative z-10">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">成员总数</p>
                <p className="text-sm font-black text-slate-700">{role.count} 人</p>
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">创建时间</p>
                <p className="text-sm font-black text-slate-700">{role.createdAt}</p>
              </div>
            </div>

            <div className="flex gap-2 relative z-10">
              <button onClick={() => openModal(role)} className="flex-1 bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-blue-600 py-2.5 rounded-xl text-xs font-bold transition-all">
                编辑权限
              </button>
              <button className="px-4 bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-500 rounded-xl transition-all">
                <i className="fa-solid fa-trash-can text-xs"></i>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 弹窗 */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in-95 flex flex-col max-h-[90vh]">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-100">
                  <i className="fa-solid fa-user-shield text-xl"></i>
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-800">{editingRole ? '编辑角色权限' : '创建系统角色'}</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">Role Permission Matrix</p>
                </div>
              </div>
              <button onClick={closeModal} className="w-10 h-10 rounded-full hover:bg-slate-200 flex items-center justify-center text-slate-400 transition-all"><i className="fa-solid fa-xmark text-xl"></i></button>
            </div>

            <div className="p-8 space-y-8 flex-1 overflow-y-auto">
              {/* 基本信息 */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">角色名称</label>
                  <input defaultValue={editingRole?.name} type="text" placeholder="输入角色名称 (如：售后主管)" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">角色编码</label>
                  <input defaultValue={editingRole?.code} type="text" placeholder="唯一编码 (如：after_sales)" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all" />
                </div>
              </div>

              {/* 权限矩阵 */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h4 className="text-sm font-black text-slate-800 flex items-center gap-2">
                    <i className="fa-solid fa-layer-group text-blue-500"></i>
                    页面级操作权限分配
                  </h4>
                  <div className="flex gap-4 text-[10px] font-black text-slate-400 uppercase">
                    <span className="w-16 text-center">仅浏览</span>
                    <span className="w-16 text-center">可编辑</span>
                  </div>
                </div>

                <div className="divide-y divide-slate-50">
                  {PAGE_MODULES.map(module => (
                    <div key={module.id} className="py-4 flex items-center justify-between group hover:bg-slate-50/50 transition-colors px-2 rounded-xl">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-700">{module.label}</span>
                        <span className="text-[10px] font-medium text-slate-400 uppercase">{module.id} module</span>
                      </div>
                      <div className="flex gap-4">
                        <div className="w-16 flex justify-center">
                          <input 
                            defaultChecked={editingRole?.permissions.includes(`${module.id}:view`)} 
                            type="checkbox" 
                            className="w-5 h-5 rounded-md border-slate-300 text-blue-600 focus:ring-blue-500 transition-all cursor-pointer" 
                          />
                        </div>
                        <div className="w-16 flex justify-center">
                          <input 
                            defaultChecked={editingRole?.permissions.includes(`${module.id}:edit`)} 
                            type="checkbox" 
                            className="w-5 h-5 rounded-md border-slate-300 text-rose-600 focus:ring-rose-500 transition-all cursor-pointer" 
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
              <button onClick={closeModal} className="px-8 py-2.5 text-sm font-black text-slate-400 hover:text-slate-600 transition-all">取消</button>
              <button onClick={closeModal} className="px-12 py-2.5 bg-blue-600 text-white rounded-xl font-black text-sm shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95">提交保存</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoleManagement;
