
import React, { useState, useRef } from 'react';

const ProductArchives: React.FC = () => {
  // 状态控制
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [selectedCount, setSelectedCount] = useState(0);

  // 引用
  const productFileRef = useRef<HTMLInputElement>(null);
  const imageFileRef = useRef<HTMLInputElement>(null);

  // 表头定义
  const columns = [
    '供应商', '商品Id', '商品货号', '商品名称', '成本价', '建议零售价', '原价', 
    '京东价', '京东更新时间', 'PC成本价', '主图', '状态', 
    '鲜丰汇展示', '实际销量', '虚拟销量', '一级分类', '二级分类', '三级分类', 
    '服务标签', '是否活动', '推荐展示', '管理标签', '创建时间', '操作'
  ];

  // 模拟选择逻辑
  const handleSelect = (checked: boolean) => {
    setSelectedCount(prev => checked ? prev + 1 : Math.max(0, prev - 1));
  };

  const handleSelectAll = (checked: boolean) => {
    setSelectedCount(checked ? 10 : 0);
  };

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
      {/* 1. 顶部标题 */}
      <div className="flex justify-between items-center bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-100">
            <i className="fa-solid fa-box-archive"></i>
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-800 tracking-tight">商品档案管理</h2>
            <p className="text-xs text-slate-400 font-medium mt-0.5">全量资产档案库 - 支持 20+ 维度联合检索</p>
          </div>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-bold text-sm shadow-lg shadow-blue-100 transition-all active:scale-95">
          <i className="fa-solid fa-plus mr-2"></i>新增商品
        </button>
      </div>

      {/* 2. 深度优化的筛选面板 (Semantic Filter Panel) */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/20 transition-all duration-500">
        <div className="space-y-6">
          {/* 第一排：核心路径 (Core Filters) */}
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 ml-1">
                <i className="fa-solid fa-magnifying-glass text-blue-500"></i> 商品名称
              </label>
              <input type="text" placeholder="输入名称/关键字" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:bg-white focus:border-blue-500 outline-none transition-all placeholder:text-slate-300" />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 ml-1">
                <i className="fa-solid fa-hashtag text-blue-500"></i> 商品货号
              </label>
              <input type="text" placeholder="精确货号" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:bg-white focus:border-blue-500 outline-none transition-all placeholder:text-slate-300" />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 ml-1">
                <i className="fa-solid fa-handshake text-blue-500"></i> 供应商
              </label>
              <div className="relative">
                <input type="text" placeholder="输入文字下拉筛选" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:bg-white focus:border-blue-500 outline-none transition-all placeholder:text-slate-300" />
                <i className="fa-solid fa-caret-down absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 text-xs pointer-events-none"></i>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 ml-1">
                <i className="fa-solid fa-circle-check text-blue-500"></i> 状态
              </label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none appearance-none cursor-pointer hover:bg-slate-100 transition-colors">
                <option>全部</option><option>上架</option><option>下架</option>
              </select>
            </div>
            <div className="flex items-end gap-2">
              <button className="flex-1 bg-slate-800 text-white font-black py-2 rounded-xl hover:bg-slate-900 transition-all shadow-lg shadow-slate-100 active:scale-95">检索</button>
              <button onClick={() => setIsFilterExpanded(!isFilterExpanded)} className={`px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all flex items-center gap-2 text-xs font-bold ${isFilterExpanded ? 'bg-blue-50 text-blue-600 border-blue-200 shadow-inner' : 'text-slate-500'}`}>
                {isFilterExpanded ? '精简' : '高级'}
                <i className={`fa-solid fa-sliders transition-transform duration-300 ${isFilterExpanded ? 'rotate-180' : ''}`}></i>
              </button>
            </div>
          </div>

          {/* 展开区：分层高级检索 (Advanced Logical Groups) */}
          {isFilterExpanded && (
            <div className="pt-6 border-t border-slate-100 animate-in slide-in-from-top-4 duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-8">
                
                {/* 组 A：类目与业务层级 */}
                <div className="space-y-5">
                  <div className="flex items-center gap-2 border-b border-slate-50 pb-2">
                    <span className="w-1 h-3 bg-blue-500 rounded-full"></span>
                    <h4 className="text-[11px] font-black text-slate-600 uppercase tracking-widest">类目与基础</h4>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400">商品类别 (三级分类)</label>
                      <button onClick={() => setIsCategoryModalOpen(true)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-left text-slate-500 flex justify-between items-center hover:border-blue-400 transition-all group">
                        <span>点击选择类别...</span>
                        <i className="fa-solid fa-layer-group opacity-30 group-hover:opacity-100 transition-opacity"></i>
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400">品类等级</label>
                        <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-[11px] outline-none"><option>全部</option><option>SS</option><option>S</option><option>A</option><option>B</option><option>C</option></select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400">商品条码</label>
                        <input type="text" placeholder="EAN-13" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-[11px] outline-none focus:bg-white" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 组 B：标签与展示策略 */}
                <div className="space-y-5">
                  <div className="flex items-center gap-2 border-b border-slate-50 pb-2">
                    <span className="w-1 h-3 bg-purple-500 rounded-full"></span>
                    <h4 className="text-[11px] font-black text-slate-600 uppercase tracking-widest">标签与展示</h4>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400">展示标签</label>
                        <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2 py-2 text-[11px] outline-none"><option>全部</option><option>爆款</option><option>新品</option></select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400">属性标签</label>
                        <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2 py-2 text-[11px] outline-none"><option>全部</option></select>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400">管理标签</label>
                      <div className="relative">
                        <input type="text" placeholder="输入并下拉筛选" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs outline-none focus:bg-white" />
                        <i className="fa-solid fa-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 text-[10px]"></i>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400">鲜丰汇展示</label>
                      <div className="flex bg-slate-100 p-1 rounded-xl">
                        {['全部', '是', '否'].map(opt => (
                          <button key={opt} className={`flex-1 py-1 text-[10px] font-black rounded-lg transition-all ${opt === '全部' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}>{opt}</button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 组 C：时效轴与地理属性 */}
                <div className="space-y-5">
                  <div className="flex items-center gap-2 border-b border-slate-50 pb-2">
                    <span className="w-1 h-3 bg-emerald-500 rounded-full"></span>
                    <h4 className="text-[11px] font-black text-slate-600 uppercase tracking-widest">时效与产地</h4>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400">产地 (省/市/区 级联模拟)</label>
                      <div className="grid grid-cols-3 gap-1">
                        <select className="bg-slate-50 border border-slate-200 rounded-lg py-1.5 px-1 text-[10px] outline-none hover:border-blue-300 transition-all"><option>省</option></select>
                        <select className="bg-slate-50 border border-slate-200 rounded-lg py-1.5 px-1 text-[10px] outline-none hover:border-blue-300 transition-all"><option>市</option></select>
                        <select className="bg-slate-50 border border-slate-200 rounded-lg py-1.5 px-1 text-[10px] outline-none hover:border-blue-300 transition-all"><option>区</option></select>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400">创建时间范围</label>
                      <div className="flex items-center gap-1">
                        <input type="date" className="flex-1 bg-slate-50 border border-slate-200 rounded-xl py-1.5 px-2 text-[10px] outline-none focus:bg-white" />
                        <span className="text-slate-300">-</span>
                        <input type="date" className="flex-1 bg-slate-50 border border-slate-200 rounded-xl py-1.5 px-2 text-[10px] outline-none focus:bg-white" />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400">京东调价时间范围</label>
                      <div className="flex items-center gap-1">
                        <input type="date" className="flex-1 bg-slate-50 border border-slate-200 rounded-xl py-1.5 px-2 text-[10px] outline-none focus:bg-white" />
                        <span className="text-slate-300">-</span>
                        <input type="date" className="flex-1 bg-slate-50 border border-slate-200 rounded-xl py-1.5 px-2 text-[10px] outline-none focus:bg-white" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 组 D：批量查询与异常监控项 */}
                <div className="space-y-5">
                  <div className="flex items-center gap-2 border-b border-slate-50 pb-2">
                    <span className="w-1 h-3 bg-rose-500 rounded-full"></span>
                    <h4 className="text-[11px] font-black text-slate-600 uppercase tracking-widest">批量工具与监控</h4>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400">多货号查询 (逗号分隔，上限 200 个)</label>
                      <textarea rows={2} placeholder="SN001, SN002, SN003..." className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-xs outline-none focus:bg-white focus:border-rose-300 transition-all resize-none scroll-smooth"></textarea>
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-3 pt-1">
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600 transition-all" />
                        <span className="text-[11px] font-black text-slate-500 group-hover:text-slate-800">小程序显示</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600 transition-all" />
                        <span className="text-[11px] font-black text-slate-500 group-hover:text-slate-800">PC显示</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-orange-600 transition-all" />
                        <span className="text-[11px] font-black text-orange-600 group-hover:text-orange-800 underline decoration-orange-200">空分类查询</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-rose-600 transition-all" />
                        <span className="text-[11px] font-black text-rose-500 group-hover:text-rose-700 animate-pulse">成本 &gt; 售价</span>
                      </label>
                    </div>
                  </div>
                </div>

              </div>
              
              {/* 展开态下的辅助操作 */}
              <div className="mt-8 pt-4 flex justify-between items-center border-t border-slate-50">
                 <div className="flex gap-4">
                    <button className="text-[11px] font-black text-slate-400 hover:text-slate-600 uppercase tracking-widest flex items-center gap-2">
                      <i className="fa-solid fa-trash-can text-[10px]"></i> 清空筛选条件
                    </button>
                    <button className="text-[11px] font-black text-blue-500 hover:text-blue-700 uppercase tracking-widest flex items-center gap-2">
                      <i className="fa-solid fa-save text-[10px]"></i> 保存当前方案
                    </button>
                 </div>
                 <div className="text-[10px] text-slate-300 font-bold uppercase italic">
                    Smart Filtering Engine v2.4
                 </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 3. 极速工具栏 - 20+ 按钮科学分层排布 */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        {/* 第一排：数据导入中心与更新 */}
        <div className="flex flex-wrap gap-2 items-center">
          <div className="flex bg-slate-100/50 p-1 rounded-xl gap-1 border border-slate-100">
            <button onClick={() => setIsImportModalOpen(true)} className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-[11px] font-black hover:bg-blue-700 shadow-sm">导入商品&主图</button>
            <button className="px-3 py-1.5 bg-white border border-slate-200 text-blue-600 rounded-lg text-[11px] font-bold hover:bg-blue-50">售价/状态/虚销导入</button>
            <button className="px-3 py-1.5 bg-white border border-slate-200 text-blue-600 rounded-lg text-[11px] font-bold hover:bg-blue-50">修改分类导入</button>
            <button className="px-3 py-1.5 bg-white border border-slate-200 text-blue-600 rounded-lg text-[11px] font-bold hover:bg-blue-50">属性标签导入</button>
            <button className="px-3 py-1.5 bg-white border border-slate-200 text-blue-600 rounded-lg text-[11px] font-bold hover:bg-blue-50">产地档案导入</button>
          </div>
          
          <div className="flex bg-amber-50/50 p-1 rounded-xl gap-1 border border-amber-100">
            <button className="px-3 py-1.5 bg-white border border-amber-200 text-amber-700 rounded-lg text-[11px] font-bold">更新批发价</button>
            <button className="px-3 py-1.5 bg-white border border-amber-200 text-amber-700 rounded-lg text-[11px] font-bold">更新扶贫标签</button>
            <button className="px-3 py-1.5 bg-white border border-amber-200 text-amber-700 rounded-lg text-[11px] font-bold">商品信息更新</button>
            <button className="px-3 py-1.5 bg-amber-600 text-white rounded-lg text-[11px] font-black">批量改价</button>
          </div>

          <div className="flex bg-slate-50 p-1 rounded-xl gap-1 border border-slate-200 ml-auto">
            <button className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-lg text-[11px] font-bold">商品税率导入</button>
            <button className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-lg text-[11px] font-bold">导入结算税率</button>
            <button className="px-3 py-1.5 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded-lg text-[11px] font-black">曦和商品导入</button>
          </div>
        </div>

        {/* 第二排：同步、导出与批量操作 */}
        <div className="flex flex-wrap gap-2 items-center pt-2 border-t border-slate-50">
          <button className="px-4 py-1.5 bg-emerald-600 text-white rounded-xl text-[11px] font-black flex items-center gap-2 hover:bg-emerald-700 shadow-sm shadow-emerald-100">
            <i className="fa-solid fa-rotate"></i>同步至ERP
          </button>
          <button className="px-4 py-1.5 bg-slate-800 text-white rounded-xl text-[11px] font-black flex items-center gap-2 hover:bg-slate-900 shadow-md">
            <i className="fa-solid fa-file-export"></i>导出商品
          </button>
          <button className="px-4 py-1.5 bg-blue-50 text-blue-700 border border-blue-100 rounded-xl text-[11px] font-black">
            全量查询JD价
          </button>
          <button className="px-4 py-1.5 bg-purple-50 text-purple-700 border border-purple-100 rounded-xl text-[11px] font-black">
            导入鲜丰汇展示状态
          </button>

          {/* 动态上下架区域 - 仅在勾选后激活 */}
          <div className={`ml-auto flex items-center gap-2 p-1 px-3 rounded-2xl transition-all ${selectedCount > 0 ? 'bg-blue-50/50 border border-blue-100 ring-4 ring-blue-50' : 'bg-slate-50'}`}>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter mr-2">批量操作 ({selectedCount})</span>
            <button 
              disabled={selectedCount === 0}
              className={`px-5 py-1.5 rounded-xl text-[11px] font-black transition-all flex items-center gap-2 
                ${selectedCount > 0 ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'bg-slate-200 text-slate-400 cursor-not-allowed grayscale'}`}
            >
              <i className="fa-solid fa-arrow-up"></i> 批量上架
            </button>
            <button 
              disabled={selectedCount === 0}
              className={`px-5 py-1.5 rounded-xl text-[11px] font-black transition-all flex items-center gap-2 
                ${selectedCount > 0 ? 'bg-rose-600 text-white shadow-lg shadow-rose-200' : 'bg-slate-200 text-slate-400 cursor-not-allowed grayscale'}`}
            >
              <i className="fa-solid fa-arrow-down"></i> 批量下架
            </button>
          </div>
        </div>
      </div>

      {/* 4. 数据表格 */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left whitespace-nowrap min-w-[3800px]">
            <thead className="bg-[#f8f9fa] border-b border-slate-100 sticky top-0 z-20">
              <tr>
                <th className="px-4 py-5 w-14 sticky left-0 bg-[#f8f9fa] shadow-[2px_0_5px_rgba(0,0,0,0.02)]">
                  <input type="checkbox" className="rounded-md border-slate-300 w-4 h-4 text-blue-600 focus:ring-blue-500" onChange={(e) => handleSelectAll(e.target.checked)} />
                </th>
                {columns.map((col, idx) => (
                  <th key={idx} className={`px-4 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[2px] ${col === '操作' ? 'sticky right-0 bg-[#f8f9fa] shadow-[-5px_0_10px_rgba(0,0,0,0.03)] text-center' : ''}`}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                <tr key={i} className="hover:bg-blue-50/20 transition-all group">
                  <td className="px-4 py-5 sticky left-0 bg-white group-hover:bg-[#fbfcfe] transition-colors">
                    <input type="checkbox" className="rounded-md border-slate-300 w-4 h-4 text-blue-600" onChange={(e) => handleSelect(e.target.checked)} checked={selectedCount > 0} />
                  </td>
                  <td className="px-4 py-5 text-sm text-slate-500 font-medium">供应商A区 {i}</td>
                  <td className="px-4 py-5 text-sm font-black text-slate-800">PRD-88{i}</td>
                  <td className="px-4 py-5 text-sm text-slate-400">SKU00{i}</td>
                  <td className="px-4 py-5 text-sm font-black text-slate-700 max-w-[300px] truncate group-hover:text-blue-600 transition-colors">演示商品名称 - 规格描述项 {i}</td>
                  <td className="px-4 py-5 text-sm font-black text-slate-800 tracking-tighter">¥ 199.00</td>
                  <td className="px-4 py-5 text-sm font-black text-slate-800 tracking-tighter">¥ 399.00</td>
                  <td className="px-4 py-5 text-sm text-slate-400 line-through tracking-tighter">¥ 599.00</td>
                  <td className="px-4 py-5 text-sm text-blue-600 font-black tracking-tighter">¥ 350.00</td>
                  <td className="px-4 py-5 text-[10px] text-slate-400 font-bold uppercase">2024-05-01</td>
                  <td className="px-4 py-5 text-sm text-slate-800 font-black">¥ 180.00</td>
                  <td className="px-4 py-5">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 overflow-hidden shadow-sm">
                      <img src={`https://picsum.photos/seed/p${i}/100/100`} className="w-full h-full object-cover" />
                    </div>
                  </td>
                  <td className="px-4 py-5"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[10px] font-black uppercase ring-1 ring-emerald-100">上架中</span></td>
                  <td className="px-4 py-5 text-sm text-emerald-600 font-black">是</td>
                  <td className="px-4 py-5 text-sm font-black text-slate-800">{i * 12}</td>
                  <td className="px-4 py-5 text-sm text-slate-400">{i * 1000}</td>
                  <td className="px-4 py-5 text-sm text-slate-600 font-bold">保健食品</td>
                  <td className="px-4 py-5 text-sm text-slate-600 font-bold">进口营养</td>
                  <td className="px-4 py-5 text-sm text-slate-600 font-bold">鱼油</td>
                  <td className="px-4 py-5"><span className="bg-blue-50 text-blue-600 text-[10px] px-2 py-0.5 rounded-lg font-black uppercase">会员专享</span></td>
                  <td className="px-4 py-5 text-sm text-slate-600 font-bold">是</td>
                  <td className="px-4 py-5 text-sm text-emerald-600 font-black underline decoration-emerald-100 underline-offset-4">是</td>
                  <td className="px-4 py-5 text-xs text-slate-400 font-bold">Q2 主推</td>
                  <td className="px-4 py-5 text-[10px] text-slate-400 font-bold uppercase">2024-05-01</td>
                  <td className="px-4 py-5 sticky right-0 bg-white group-hover:bg-[#fbfcfe] transition-colors text-center shadow-[-5px_0_15px_rgba(0,0,0,0.05)]">
                    <div className="flex items-center gap-1.5 justify-center">
                      <button className="px-3 py-1.5 text-[10px] font-black text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-600 hover:text-white transition-all active:scale-95 shadow-sm">编辑</button>
                      <button className="px-3 py-1.5 text-[10px] font-black text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-all active:scale-95 shadow-sm">详情</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. 批量导入商品&主图弹窗 */}
      {isImportModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-xl rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
                  <i className="fa-solid fa-cloud-arrow-up text-lg"></i>
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-800 tracking-tight">批量导入资产中心</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-0.5">Batch Asset Import Gateway</p>
                </div>
              </div>
              <button onClick={() => setIsImportModalOpen(false)} className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-all">
                <i className="fa-solid fa-xmark text-lg"></i>
              </button>
            </div>

            <div className="p-8 grid grid-cols-1 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-sm font-black">1</div>
                  <h4 className="text-sm font-black text-slate-700 uppercase tracking-widest">商品基础数据</h4>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center justify-center gap-3 py-5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-600 hover:bg-white hover:border-blue-400 hover:text-blue-600 transition-all group">
                    <i className="fa-solid fa-file-excel text-xl opacity-40 group-hover:opacity-100"></i>
                    <span className="text-xs font-black">下载商品模板</span>
                  </button>
                  <button onClick={() => productFileRef.current?.click()} className="flex items-center justify-center gap-3 py-5 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95">
                    <i className="fa-solid fa-upload"></i>
                    <span className="text-xs font-black">上传 XLSX 格式文件</span>
                  </button>
                  <input type="file" ref={productFileRef} className="hidden" accept=".xlsx,.xls" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center text-sm font-black">2</div>
                  <h4 className="text-sm font-black text-slate-700 uppercase tracking-widest">商品主图素材</h4>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center justify-center gap-3 py-5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-600 hover:bg-white hover:border-indigo-400 hover:text-indigo-600 transition-all group">
                    <i className="fa-solid fa-file-zipper text-xl opacity-40 group-hover:opacity-100"></i>
                    <span className="text-xs font-black">下载主图模板</span>
                  </button>
                  <button onClick={() => imageFileRef.current?.click()} className="flex items-center justify-center gap-3 py-5 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95">
                    <i className="fa-solid fa-images"></i>
                    <span className="text-xs font-black">上传 ZIP 压缩包</span>
                  </button>
                  <input type="file" ref={imageFileRef} className="hidden" accept=".zip" />
                </div>
              </div>
            </div>

            <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button onClick={() => setIsImportModalOpen(false)} className="px-10 py-2.5 bg-slate-800 text-white rounded-xl font-black text-sm shadow-lg shadow-slate-100 hover:bg-slate-900 transition-all active:scale-95">确定并关闭</button>
            </div>
          </div>
        </div>
      )}

      {/* 6. 分类选择弹窗 */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                  <i className="fa-solid fa-folder-tree text-lg"></i>
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-800 tracking-tight">三级分类勾选器</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-0.5">Category Tree Architecture</p>
                </div>
              </div>
              <button onClick={() => setIsCategoryModalOpen(false)} className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-all">
                <i className="fa-solid fa-xmark text-lg"></i>
              </button>
            </div>

            <div className="p-8 flex-1 overflow-y-auto space-y-6">
               <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 sticky top-0 z-10">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-[2px]">快速指令</span>
                  <div className="h-4 w-px bg-slate-200"></div>
                  <button className="px-5 py-1.5 bg-white border border-slate-200 rounded-xl text-[11px] font-black text-blue-600 shadow-sm hover:bg-blue-50 transition-all active:scale-95">智能全选</button>
                  <button className="px-5 py-1.5 bg-white border border-slate-200 rounded-xl text-[11px] font-black text-slate-600 shadow-sm hover:bg-slate-100 transition-all active:scale-95">撤销反选</button>
               </div>
               
               <div className="space-y-6">
                  {[1, 2, 3].map(level1 => (
                    <div key={level1} className="border border-slate-100 rounded-3xl p-6 space-y-4 hover:border-emerald-200 transition-colors bg-slate-50/20 group">
                      <div className="flex items-center gap-3">
                        <input type="checkbox" className="rounded-md border-slate-300 text-emerald-600 w-5 h-5 focus:ring-emerald-500 transition-all" />
                        <span className="text-base font-black text-slate-800 decoration-emerald-200/50 underline-offset-8 underline decoration-2 group-hover:text-emerald-700 transition-colors">一级分类 - {level1 === 1 ? '食品生鲜' : level1 === 2 ? '美妆个护' : '家用电器'}</span>
                      </div>
                      <div className="ml-10 space-y-6">
                        {[1, 2].map(level2 => (
                          <div key={level2} className="space-y-3">
                             <div className="flex items-center gap-3">
                                <input type="checkbox" className="rounded-md border-slate-300 text-emerald-600 w-4 h-4 focus:ring-emerald-500" />
                                <span className="text-sm font-bold text-slate-600 flex items-center gap-2">
                                  <i className="fa-solid fa-folder-open text-amber-400 text-[10px]"></i>
                                  二级子类 {level2}
                                </span>
                             </div>
                             <div className="ml-8 grid grid-cols-2 sm:grid-cols-3 gap-2">
                                {[1, 2, 3, 4].map(level3 => (
                                  <label key={level3} className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-slate-100 cursor-pointer hover:border-emerald-400 hover:shadow-sm transition-all group/item">
                                    <input type="checkbox" className="rounded-md border-slate-300 text-emerald-600 w-3.5 h-3.5" />
                                    <span className="text-xs font-medium text-slate-500 group-hover/item:text-emerald-700 transition-colors">细分项 {level3}</span>
                                  </label>
                                ))}
                             </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
               </div>
            </div>

            <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-end gap-4 sticky bottom-0 z-10">
              <button onClick={() => setIsCategoryModalOpen(false)} className="px-8 py-2.5 text-sm font-black text-slate-400 hover:text-slate-600 transition-all">取消操作</button>
              <button onClick={() => setIsCategoryModalOpen(false)} className="px-12 py-2.5 bg-blue-600 text-white rounded-xl font-black text-sm shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95">确定选择并应用</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductArchives;
