
import React, { useState } from 'react';

interface Staff {
  id: string;
  loginName: string;
  realName: string;
  phone: string;
  roleId: string;
  roleName: string;
  status: boolean;
  avatar: string;
}

const ROLES = [
  { id: '1', name: '超级管理员' },
  { id: '2', name: '运营专员' },
  { id: '3', name: '财务对账' },
];

const StaffManagement: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);
  const [staffs, setStaffs] = useState<Staff[]>([
    { id: '1', loginName: 'admin_sys', realName: '张大卫', phone: '13800001111', roleId: '1', roleName: '超级管理员', status: true, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=david' },
    { id: '2', loginName: 'lucy_oper', realName: '王露西', phone: '13911112222', roleId: '2', roleName: '运营专员', status: true, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lucy' },
    { id: '3', loginName: 'tom_finance', realName: '汤姆金', phone: '13733334444', roleId: '3', roleName: '财务对账', status: false, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tom' },
  ]);

  const openModal = (staff?: Staff) => {
    setEditingStaff(staff || null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingStaff(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* 头部 */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
            <span className="w-2 h-8 bg-emerald-600 rounded-full"></span>
            员工管理
          </h2>
          <p className="text-slate-500 text-sm mt-1 font-medium">配置内部人员账号，绑定相应的业务角色以获得对应权限。</p>
        </div>
        <button 
          onClick={() => openModal()}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-emerald-100 transition-all active:scale-95"
        >
          <i className="fa-solid fa-user-plus"></i> 新增内部员工
        </button>
      </div>

      {/* 数据表格 */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left whitespace-nowrap">
            <thead className="bg-[#f8f9fa] border-b border-slate-100">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">员工信息</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">登录名</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">手机号</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">角色绑定</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">状态</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 font-medium">
              {staffs.map(staff => (
                <tr key={staff.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-3">
                      <img src={staff.avatar} className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 shadow-sm" alt="" />
                      <span className="text-sm font-black text-slate-800">{staff.realName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-bold text-slate-400 font-mono tracking-tight uppercase">{staff.loginName}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-black text-slate-600">{staff.phone}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black border border-blue-100">
                      {staff.roleName}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${staff.status ? 'bg-emerald-500 shadow-lg shadow-emerald-100' : 'bg-rose-400'}`}></div>
                      <span className={`text-[10px] font-black uppercase ${staff.status ? 'text-emerald-600' : 'text-rose-400'}`}>
                        {staff.status ? 'ACTIVE' : 'LOCKED'}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-3 justify-center">
                      <button onClick={() => openModal(staff)} className="px-4 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-black hover:bg-blue-600 hover:text-white transition-all active:scale-95 shadow-sm">编辑</button>
                      <button className="px-4 py-1.5 bg-slate-100 text-slate-400 rounded-lg text-[10px] font-black hover:bg-rose-500 hover:text-white transition-all active:scale-95">删除</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 弹窗 */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-lg rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in-95">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-100">
                  <i className="fa-solid fa-user-gear text-xl"></i>
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-800">{editingStaff ? '编辑员工信息' : '新增员工账号'}</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">Staff Account Provisioning</p>
                </div>
              </div>
              <button onClick={closeModal} className="w-10 h-10 rounded-full hover:bg-slate-200 flex items-center justify-center text-slate-400 transition-all"><i className="fa-solid fa-xmark text-xl"></i></button>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">登录名 (不可更改)</label>
                  <input defaultValue={editingStaff?.loginName} readOnly={!!editingStaff} type="text" placeholder="如：jack_admin" className={`w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:bg-white focus:border-emerald-500 outline-none transition-all ${editingStaff ? 'opacity-50' : ''}`} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">真实姓名</label>
                  <input defaultValue={editingStaff?.realName} type="text" placeholder="请输入员工姓名" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:bg-white focus:border-emerald-500 outline-none transition-all" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">手机号</label>
                <input defaultValue={editingStaff?.phone} type="text" placeholder="请输入11位手机号" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:bg-white focus:border-emerald-500 outline-none transition-all" />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">角色绑定</label>
                <div className="relative">
                  <select defaultValue={editingStaff?.roleId} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-black focus:bg-white appearance-none cursor-pointer">
                    <option value="">请选择所属业务角色</option>
                    {ROLES.map(role => (
                      <option key={role.id} value={role.id}>{role.name}</option>
                    ))}
                  </select>
                  <i className="fa-solid fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 text-xs pointer-events-none"></i>
                </div>
              </div>

              {!editingStaff && (
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">初始密码</label>
                  <input type="password" placeholder="建议包含字母与数字" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:bg-white outline-none transition-all" />
                </div>
              )}

              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex flex-col">
                  <span className="text-sm font-black text-slate-700">启用账号状态</span>
                  <span className="text-[10px] font-bold text-slate-400">禁用后该账号将无法登录系统</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked={editingStaff ? editingStaff.status : true} className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>
            </div>

            <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
              <button onClick={closeModal} className="px-8 py-2.5 text-sm font-black text-slate-400 hover:text-slate-600 transition-all">取消</button>
              <button onClick={closeModal} className="px-12 py-2.5 bg-emerald-600 text-white rounded-xl font-black text-sm shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all active:scale-95">确认提交</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffManagement;
