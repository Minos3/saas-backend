
import React, { useState } from 'react';

interface CategoryNode {
  id: string;
  name: string;
  display: boolean;
  sort: number;
  icon?: string;
  banner?: string;
  level: 1 | 2 | 3;
  children?: CategoryNode[];
}

interface ModalState {
  isOpen: boolean;
  level: 1 | 2 | 3;
  parentName?: string;
  parentId?: string;
}

const ProductCategory: React.FC = () => {
  const [expandedIds, setExpandedIds] = useState<string[]>(['122', '198']);
  const [modal, setModal] = useState<ModalState>({ isOpen: false, level: 1 });

  const toggleExpand = (id: string) => {
    setExpandedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const openAddModal = (level: 1 | 2 | 3, parentName?: string, parentId?: string) => {
    setModal({ isOpen: true, level, parentName, parentId });
  };

  const closeFormModal = () => setModal({ ...modal, isOpen: false });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
      {/* 1. 顶部标题 */}
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#26b8bf] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-cyan-100">
            <i className="fa-solid fa-sitemap text-xl"></i>
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">商品分类管理</h2>
            <p className="text-slate-500 text-sm mt-0.5">多级类目架构维护 - 支撑商城核心导航体系</p>
          </div>
        </div>
        <button 
          onClick={() => openAddModal(1)}
          className="bg-[#26b8bf] hover:bg-[#1f9fa6] text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all active:scale-95 shadow-lg shadow-cyan-100"
        >
          <i className="fa-solid fa-plus"></i> 新增一级分类
        </button>
      </div>

      {/* 2. 数据表格 */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left whitespace-nowrap">
            <thead className="bg-[#f8f9fa] border-b border-slate-100 sticky top-0 z-10">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[2px]">分类名称</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[2px]">分类ID</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[2px]">是否显示</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[2px]">排序</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[2px]">图标</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[2px]">Banner图片</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[2px] text-center">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {/* Level 1: 粮油副食 */}
              <tr className="hover:bg-slate-50 transition-colors group">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <button onClick={() => toggleExpand('122')} className="w-6 h-6 flex items-center justify-center border border-slate-200 rounded-lg text-[10px] text-slate-400 hover:text-[#26b8bf] hover:border-[#26b8bf] transition-all">
                      {expandedIds.includes('122') ? <i className="fa-solid fa-minus"></i> : <i className="fa-solid fa-plus"></i>}
                    </button>
                    <span className="font-black text-slate-800 group-hover:text-[#26b8bf] transition-colors">粮油副食</span>
                  </div>
                </td>
                <td className="px-6 py-5 text-sm font-bold text-slate-400 tracking-tight">122</td>
                <td className="px-6 py-5"><span className="px-2.5 py-1 bg-emerald-50 text-emerald-600 rounded-lg font-black text-[10px] ring-1 ring-emerald-100">是</span></td>
                <td className="px-6 py-5 text-sm font-black text-slate-600">22</td>
                <td className="px-6 py-5">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center overflow-hidden">
                    <img src="https://picsum.photos/seed/cat1icon/80/80" className="w-full h-full object-cover" />
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="h-10 w-24 rounded-xl bg-slate-50 border border-slate-100 overflow-hidden shadow-inner">
                    <img src="https://picsum.photos/seed/cat1banner/200/80" className="w-full h-full object-cover" />
                  </div>
                </td>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4 justify-center">
                    <button onClick={() => openAddModal(2, '粮油副食', '122')} className="text-[#26b8bf] hover:text-[#1a8a8e] font-black text-[11px] flex items-center gap-1.5 transition-all"><i className="fa-solid fa-plus-circle"></i>新增二级</button>
                    <button className="text-slate-400 hover:text-slate-600 font-black text-[11px] flex items-center gap-1.5 transition-all"><i className="fa-solid fa-pen"></i>编辑</button>
                    <button className="text-rose-400 hover:text-rose-600 font-black text-[11px] flex items-center gap-1.5 transition-all"><i className="fa-solid fa-trash-can"></i>删除</button>
                  </div>
                </td>
              </tr>

              {/* Level 2: 大米 (Nested) */}
              {expandedIds.includes('122') && (
                <>
                  <tr className="bg-slate-50/40 hover:bg-slate-50 transition-colors group">
                    <td className="px-8 py-4 pl-20">
                      <div className="flex items-center gap-4">
                        <button onClick={() => toggleExpand('198')} className="w-6 h-6 flex items-center justify-center border border-slate-200 rounded-lg text-[10px] text-slate-400 hover:bg-white transition-all">
                          {expandedIds.includes('198') ? <i className="fa-solid fa-minus"></i> : <i className="fa-solid fa-plus"></i>}
                        </button>
                        <span className="font-bold text-slate-700">大米系列</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-400 tracking-tight">198</td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-500">是</td>
                    <td className="px-6 py-4 text-sm font-black text-slate-500">181</td>
                    <td className="px-6 py-4 text-slate-200"><i className="fa-solid fa-image text-lg opacity-20"></i></td>
                    <td className="px-6 py-4 text-slate-200">-</td>
                    <td className="px-8 py-4">
                      <div className="flex items-center gap-4 justify-center">
                        <button onClick={() => openAddModal(3, '粮油副食 / 大米系列', '198')} className="text-[#26b8bf] hover:text-[#1a8a8e] font-black text-[11px] flex items-center gap-1.5 transition-all"><i className="fa-solid fa-plus-circle"></i>新增三级</button>
                        <button className="text-slate-400 hover:text-slate-600 font-black text-[11px] flex items-center gap-1.5 transition-all"><i className="fa-solid fa-pen"></i>编辑</button>
                        <button className="text-rose-400 hover:text-rose-600 font-black text-[11px] flex items-center gap-1.5 transition-all">删除</button>
                      </div>
                    </td>
                  </tr>

                  {/* Level 3 Items */}
                  {expandedIds.includes('198') && (
                    <>
                      {['江苏大米', '东北大米', '精品长粒米'].map((name, idx) => (
                        <tr key={name} className="hover:bg-white transition-colors group">
                          <td className="px-8 py-4 pl-32">
                            <div className="flex items-center gap-3">
                              <div className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-[#26b8bf] transition-colors"></div>
                              <span className="text-slate-500 text-sm font-medium">{name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-[11px] font-bold text-slate-300 uppercase tracking-widest">23{idx + 6}</td>
                          <td className="px-6 py-4 text-sm font-bold text-slate-400">是</td>
                          <td className="px-6 py-4 text-sm text-slate-400 font-bold">{215 - idx}</td>
                          <td className="px-6 py-4">
                            <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 overflow-hidden shadow-sm">
                              <img src={`https://picsum.photos/seed/l3-${idx}/80/80`} className="w-full h-full object-cover" />
                            </div>
                          </td>
                          <td className="px-6 py-4 text-slate-100">-</td>
                          <td className="px-8 py-4">
                            <div className="flex items-center gap-4 justify-center">
                              <button className="text-slate-300 hover:text-slate-500 font-black text-[11px] flex items-center gap-1.5 transition-all"><i className="fa-solid fa-arrow-up"></i></button>
                              <button className="text-slate-300 hover:text-slate-500 font-black text-[11px] flex items-center gap-1.5 transition-all"><i className="fa-solid fa-arrow-down"></i></button>
                              <button className="text-slate-400 hover:text-slate-600 font-black text-[11px] flex items-center gap-1.5 transition-all">编辑</button>
                              <button className="text-rose-300 hover:text-rose-500 font-black text-[11px] flex items-center gap-1.5 transition-all">删除</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </>
                  )}
                </>
              )}
              
              {/* 其他一级分类模拟数据 */}
              {['鲜榨果汁', '速冻点心', '有机果蔬'].map((name, i) => (
                <tr key={name} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <button className="w-6 h-6 flex items-center justify-center border border-slate-200 rounded-lg text-[10px] text-slate-400 hover:border-[#26b8bf] transition-all"><i className="fa-solid fa-plus"></i></button>
                      <span className="font-black text-slate-800">{name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm font-bold text-slate-400 tracking-tight">{200 + i}</td>
                  <td className="px-6 py-5"><span className="px-2.5 py-1 bg-emerald-50 text-emerald-600 rounded-lg font-black text-[10px] ring-1 ring-emerald-100">是</span></td>
                  <td className="px-6 py-5 text-sm font-black text-slate-600">{150 - i}</td>
                  <td className="px-6 py-5">
                     <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center overflow-hidden"><img src={`https://picsum.photos/seed/cat${i+5}/80/80`} className="w-full h-full object-cover" /></div>
                  </td>
                  <td className="px-6 py-5"><div className="h-10 w-24 rounded-xl bg-slate-100 border border-slate-100"></div></td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4 justify-center">
                      <button onClick={() => openAddModal(2, name)} className="text-[#26b8bf] font-black text-[11px]"><i className="fa-solid fa-plus-circle mr-1"></i>新增二级</button>
                      <button className="text-slate-400 font-black text-[11px]">编辑</button>
                      <button className="text-rose-400 font-black text-[11px]">删除</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. 级联表单弹窗 (动态适配一级/二级/三级) */}
      {modal.isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col">
            
            {/* 弹窗头部 */}
            <div className="p-10 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center relative overflow-hidden">
               <div className="relative z-10 flex items-center gap-5">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-xl ${modal.level === 1 ? 'bg-[#26b8bf] shadow-cyan-100' : modal.level === 2 ? 'bg-blue-600 shadow-blue-100' : 'bg-emerald-600 shadow-emerald-100'}`}>
                    <i className={`fa-solid ${modal.level === 1 ? 'fa-plus' : 'fa-folder-tree'} text-xl`}></i>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-800 tracking-tight">新增{modal.level}级分类</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] mt-0.5">Category Creation Wizard</p>
                  </div>
               </div>
               <button onClick={closeFormModal} className="w-12 h-12 rounded-full hover:bg-slate-200/50 flex items-center justify-center text-slate-400 transition-all active:scale-95">
                  <i className="fa-solid fa-xmark text-xl"></i>
               </button>
               {/* 背景装饰 */}
               <div className="absolute top-0 right-0 w-32 h-32 bg-slate-200/10 rounded-full -mr-16 -mt-16"></div>
            </div>

            {/* 弹窗内容 */}
            <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
              
              {/* 上级提示 (如果是二、三级) */}
              {modal.level > 1 && (
                <div className="p-5 bg-blue-50/50 border border-blue-100 rounded-3xl flex items-center justify-between group">
                   <div className="flex flex-col">
                     <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">所属父级节点</span>
                     <span className="text-sm font-black text-blue-700 mt-1">{modal.parentName || '未指定'}</span>
                   </div>
                   <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm group-hover:scale-110 transition-transform">
                      <i className="fa-solid fa-link"></i>
                   </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2 col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] ml-1">分类名称 <span className="text-rose-500">*</span></label>
                  <input type="text" placeholder="输入分类名称 (如：新鲜时令果)" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-bold focus:bg-white focus:border-[#26b8bf] outline-none transition-all placeholder:text-slate-300" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] ml-1">显示排序</label>
                  <input type="number" defaultValue={0} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-black focus:bg-white outline-none transition-all" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] ml-1">是否显示在商城</label>
                  <div className="flex bg-slate-50 p-1 rounded-2xl border border-slate-200">
                    <button className="flex-1 py-3 text-xs font-black bg-white rounded-xl shadow-sm text-[#26b8bf]">开启显示</button>
                    <button className="flex-1 py-3 text-xs font-black text-slate-400 hover:text-slate-600 transition-all">隐藏此项</button>
                  </div>
                </div>

                {/* 资源上传部分 */}
                <div className="space-y-3 col-span-2 pt-4">
                  <div className="flex items-center gap-3">
                    <span className="w-1 h-3 bg-[#26b8bf] rounded-full"></span>
                    <h4 className="text-[11px] font-black text-slate-600 uppercase tracking-widest">多媒体素材配置</h4>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6">
                    {/* 图标上传 */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400">分类图标 (建议 80x80)</label>
                      <div className="w-full aspect-square max-w-[120px] bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-slate-100 hover:border-[#26b8bf]/50 transition-all group">
                         <i className="fa-solid fa-cloud-arrow-up text-slate-300 text-2xl group-hover:text-[#26b8bf] transition-colors"></i>
                         <span className="text-[10px] font-bold text-slate-400">点击上传</span>
                      </div>
                    </div>

                    {/* Banner 仅在一级分类显示 */}
                    {modal.level === 1 && (
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400">Banner 横幅 (建议 750x300)</label>
                        <div className="w-full h-[120px] bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-slate-100 hover:border-[#26b8bf]/50 transition-all group overflow-hidden relative">
                           <i className="fa-solid fa-panorama text-slate-300 text-3xl group-hover:text-[#26b8bf] transition-colors"></i>
                           <span className="text-[10px] font-bold text-slate-400">点击上传广告图</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* 弹窗脚部 */}
            <div className="p-10 border-t border-slate-100 bg-slate-50/30 flex justify-end gap-4">
              <button onClick={closeFormModal} className="px-10 py-3 text-sm font-black text-slate-400 hover:text-slate-600 transition-all">取消操作</button>
              <button onClick={closeFormModal} className="px-14 py-3 bg-slate-900 text-white rounded-2xl font-black text-sm shadow-xl shadow-slate-100 hover:bg-black transition-all active:scale-95">提交保存并发布</button>
            </div>
          </div>
        </div>
      )}

      {/* 滚动样式注入 */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
      `}</style>
    </div>
  );
};

export default ProductCategory;
