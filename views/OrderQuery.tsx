
import React, { useState } from 'react';

const OrderQuery: React.FC = () => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  const columns = [
    '下单时间', '完成时间', '订单状态', '商户名称', '商户订单号', 
    '平台订单号', 'JD订单号', '实付金额', '下单人手机号', 
    '收货人', '收件人手机号', '订单来源', '供应商', '操作'
  ];

  const handleOpenDetails = (i: number) => {
    setSelectedOrder({ id: i, sn: `P-ORD-99881122${i}` });
    setIsDetailsModalOpen(true);
  };

  const handleOpenEdit = (i: number) => {
    setSelectedOrder({ id: i, sn: `P-ORD-99881122${i}` });
    setIsEditModalOpen(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
      {/* 1. 顶部标题 */}
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
            <span className="w-2 h-8 bg-slate-800 rounded-full"></span>
            订单查询
          </h2>
          <p className="text-slate-500 text-sm mt-1 font-medium">全链路追踪商城订单流转状态，支持多平台订单号联合检索。</p>
        </div>
        <button className="bg-slate-800 hover:bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-slate-200 transition-all active:scale-95">
          <i className="fa-solid fa-file-export"></i> 导出订单明细
        </button>
      </div>

      {/* 2. 检索区 */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">平台订单号</label>
            <input type="text" placeholder="输入订单号" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:bg-white focus:border-blue-400 transition-all" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">手机号</label>
            <input type="text" placeholder="下单人/收件人手机" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:bg-white transition-all" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">订单状态</label>
            <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:bg-white appearance-none cursor-pointer">
              <option>全部</option>
              <option>待支付</option>
              <option>待发货</option>
              <option>已完成</option>
              <option>已关闭</option>
            </select>
          </div>
          <div className="flex items-end gap-2 xl:col-span-2">
            <button className="flex-1 bg-blue-600 text-white font-black py-2.5 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">开始查询</button>
            <button className="px-4 py-2.5 border border-slate-200 text-slate-400 rounded-xl hover:bg-slate-50 transition-all">
              <i className="fa-solid fa-rotate-right"></i>
            </button>
          </div>
        </div>
      </div>

      {/* 3. 数据表格 */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left whitespace-nowrap min-w-[2000px]">
            <thead className="bg-[#f8f9fa] border-b border-slate-100">
              <tr>
                {columns.map((col, idx) => (
                  <th key={idx} className={`px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-wider ${col === '操作' ? 'sticky right-0 bg-[#f8f9fa] shadow-[-10px_0_10px_-5px_rgba(0,0,0,0.03)] text-center' : ''}`}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4 text-sm text-slate-500">2024-05-01 12:00:0{i}</td>
                  <td className="px-6 py-4 text-sm text-slate-400 italic">2024-05-01 14:30:22</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${i % 3 === 0 ? 'bg-emerald-100 text-emerald-700' : i % 3 === 1 ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                      {i % 3 === 0 ? '已完成' : i % 3 === 1 ? '待支付' : '待发货'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-800">官方数码品牌专营店 {i}</td>
                  <td className="px-6 py-4 text-sm text-slate-500 tracking-tight">M-ORD-202400{i}</td>
                  <td className="px-6 py-4 text-sm font-black text-blue-600 tracking-tight">P-ORD-99881122{i}</td>
                  <td className="px-6 py-4 text-sm text-slate-400 italic tracking-tight">JD-33221100{i}</td>
                  <td className="px-6 py-4 text-sm font-black text-slate-800 tracking-tighter">¥ {(i * 128.5).toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">138****000{i}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-700">张测试{i}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">139****111{i}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-[10px] font-black border border-blue-100">微信小程序</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">主力供应商-B座</td>
                  <td className="px-6 py-4 sticky right-0 bg-white group-hover:bg-slate-50 transition-colors shadow-[-10px_0_10px_-5px_rgba(0,0,0,0.05)] text-center">
                    <div className="flex items-center gap-2 justify-center">
                      <button 
                        onClick={() => handleOpenDetails(i)}
                        className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-xl text-xs font-black hover:bg-blue-600 hover:text-white transition-all flex items-center gap-1.5 border border-blue-100 active:scale-95"
                      >
                        <i className="fa-solid fa-eye text-[10px]"></i> 查看详情
                      </button>
                      <button 
                        onClick={() => handleOpenEdit(i)}
                        className="px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-xl text-xs font-black hover:bg-emerald-600 hover:text-white transition-all flex items-center gap-1.5 border border-emerald-100 active:scale-95"
                      >
                        <i className="fa-solid fa-map-location-dot text-[10px]"></i> 编辑收货
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. 编辑收货弹窗 */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-lg rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in-95">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-100">
                  <i className="fa-solid fa-truck-ramp-box text-lg"></i>
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-800 tracking-tight">修改收货资产信息</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">Shipping Address Adjustment</p>
                </div>
              </div>
              <button onClick={() => setIsEditModalOpen(false)} className="w-10 h-10 rounded-full hover:bg-slate-200 flex items-center justify-center text-slate-400 transition-all"><i className="fa-solid fa-xmark text-xl"></i></button>
            </div>
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">收货人姓名</label>
                  <input type="text" placeholder="请输入姓名" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-emerald-500 outline-none transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">收货人电话</label>
                  <input type="text" placeholder="11位手机号码" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-emerald-500 outline-none transition-all" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">配送地区 (省 / 市 / 区)</label>
                <div className="grid grid-cols-3 gap-2">
                  <select className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-sm outline-none focus:bg-white hover:border-emerald-300 transition-all"><option>江苏省</option></select>
                  <select className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-sm outline-none focus:bg-white hover:border-emerald-300 transition-all"><option>南京市</option></select>
                  <select className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-sm outline-none focus:bg-white hover:border-emerald-300 transition-all"><option>鼓楼区</option></select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">详细收货地址</label>
                <textarea rows={3} placeholder="请输入详细街道、楼层、门牌号" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-emerald-500 outline-none transition-all resize-none"></textarea>
              </div>
            </div>
            <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
              <button onClick={() => setIsEditModalOpen(false)} className="px-8 py-2.5 text-sm font-black text-slate-400 hover:text-slate-600 transition-all">取消</button>
              <button onClick={() => setIsEditModalOpen(false)} className="px-12 py-2.5 bg-emerald-600 text-white rounded-xl font-black text-sm shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all active:scale-95">提交保存地址</button>
            </div>
          </div>
        </div>
      )}

      {/* 5. 订单详情弹窗 (深度信息聚合面板) */}
      {isDetailsModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-slate-50 w-full max-w-7xl rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 flex flex-col max-h-[90vh]">
            {/* 头部信息 */}
            <div className="p-8 border-b border-slate-200 bg-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-100">
                  <i className="fa-solid fa-file-invoice text-xl"></i>
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-2xl font-black text-slate-800 tracking-tight">订单详情中心</h3>
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black border border-blue-100 uppercase tracking-widest">已支付待发货</span>
                  </div>
                  <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">Platform Order ID: <span className="text-slate-600 font-black">{selectedOrder?.sn}</span></p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-6 py-2.5 bg-slate-800 text-white rounded-xl font-black text-sm hover:bg-slate-900 transition-all shadow-lg active:scale-95">打印发货单</button>
                <button onClick={() => setIsDetailsModalOpen(false)} className="w-12 h-12 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-all"><i className="fa-solid fa-xmark text-xl"></i></button>
              </div>
            </div>

            {/* 内容滚动区 */}
            <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
              
              {/* 信息看板组 */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                
                {/* 基础看板 */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                   <h4 className="text-[11px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-2 border-b border-slate-50 pb-3">
                     <i className="fa-solid fa-circle-info"></i> 基础运营信息
                   </h4>
                   <div className="space-y-3">
                      {[
                        ['订单状态', '已支付'], ['售后状态', '无'], ['发货状态', '部分已发货'],
                        ['是否全部发货', '否'], ['客户昵称', '极客张三'], ['下单人手机', '13812345678'],
                        ['供应商', '江苏永辉实业'], ['来源平台', '微信小程序'], ['买家备注', '请务必下午送达']
                      ].map(([k, v]) => (
                        <div key={k} className="flex justify-between items-center text-xs">
                           <span className="text-slate-400 font-bold">{k}</span>
                           <span className={`font-black ${k === '订单状态' ? 'text-blue-600' : 'text-slate-700'}`}>{v}</span>
                        </div>
                      ))}
                   </div>
                </div>

                {/* 时间轴看板 */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                   <h4 className="text-[11px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-2 border-b border-slate-50 pb-3">
                     <i className="fa-solid fa-timeline"></i> 关键时间节点
                   </h4>
                   <div className="space-y-6 pt-2">
                      {[
                        ['下单时间', '2024-05-18 10:22:33', 'fa-cart-plus', 'text-emerald-500'],
                        ['发货时间', '2024-05-18 14:10:12', 'fa-truck-fast', 'text-blue-500'],
                        ['完成时间', '-', 'fa-check-double', 'text-slate-300'],
                        ['失效时间', '2024-05-25 10:22:33', 'fa-hourglass-end', 'text-rose-400']
                      ].map(([k, v, icon, color]) => (
                        <div key={k} className="flex gap-4 relative">
                           <div className={`w-8 h-8 rounded-full ${color} bg-opacity-10 flex items-center justify-center shrink-0`}>
                              <i className={`fa-solid ${icon} text-[10px]`}></i>
                           </div>
                           <div className="flex flex-col">
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{k}</span>
                              <span className="text-xs font-black text-slate-700 mt-0.5">{v}</span>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>

                {/* 编号溯源看板 */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                   <h4 className="text-[11px] font-black text-purple-600 uppercase tracking-widest flex items-center gap-2 border-b border-slate-50 pb-3">
                     <i className="fa-solid fa-id-card"></i> 订单编码溯源
                   </h4>
                   <div className="space-y-4">
                      {[
                        ['商户订单号', 'M-20240518-X991'],
                        ['平台订单号', selectedOrder?.sn],
                        ['京东订单号', 'JD-2331-44221']
                      ].map(([k, v]) => (
                        <div key={k} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-purple-200 transition-all">
                           <p className="text-[10px] font-bold text-slate-400 uppercase">{k}</p>
                           <p className="text-xs font-black text-slate-800 mt-1 flex justify-between items-center tracking-tight">
                              {v} <i className="fa-solid fa-copy text-[10px] opacity-0 group-hover:opacity-100 cursor-pointer text-purple-500 transition-opacity"></i>
                           </p>
                        </div>
                      ))}
                   </div>
                </div>

                {/* 费用明细看板 */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4 lg:col-span-2 xl:col-span-1">
                   <h4 className="text-[11px] font-black text-amber-600 uppercase tracking-widest flex items-center gap-2 border-b border-slate-50 pb-3">
                     <i className="fa-solid fa-hand-holding-dollar"></i> 交易结算明细
                   </h4>
                   <div className="grid grid-cols-2 gap-y-3 gap-x-6">
                      {[
                        ['订单总额', '¥ 1,280.00', 'text-slate-500'],
                        ['实付金额', '¥ 1,150.00', 'text-rose-600 font-black text-sm'],
                        ['成本价合计', '¥ 850.00', 'text-slate-500'],
                        ['优惠金额', '- ¥ 130.00', 'text-emerald-500'],
                        ['配送费', '¥ 12.00', 'text-slate-500'],
                        ['JD运费(商)', '¥ 12.00', 'text-slate-500']
                      ].map(([k, v, cls]) => (
                        <div key={k} className="flex flex-col gap-0.5">
                           <span className="text-[10px] font-bold text-slate-400 uppercase">{k}</span>
                           <span className={`tracking-tighter ${cls}`}>{v}</span>
                        </div>
                      ))}
                      <div className="col-span-2 pt-2 border-t border-slate-50 mt-1">
                        <div className="flex justify-between items-center p-3 bg-amber-50 rounded-2xl">
                           <span className="text-xs font-black text-amber-700">预估毛利</span>
                           <span className="text-sm font-black text-amber-700 tracking-tighter">¥ 300.00</span>
                        </div>
                      </div>
                   </div>
                </div>

                {/* 收件资产详情 */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                   <h4 className="text-[11px] font-black text-rose-600 uppercase tracking-widest flex items-center gap-2 border-b border-slate-50 pb-3">
                     <i className="fa-solid fa-map-pin"></i> 收件终端资产
                   </h4>
                   <div className="space-y-4 pt-1">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center font-black">收</div>
                        <div className="flex flex-col">
                           <span className="text-sm font-black text-slate-800">张测试三</span>
                           <span className="text-xs font-bold text-slate-400 tracking-widest">13912345678</span>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">配送地区及详细路径</p>
                         <p className="text-xs font-bold text-slate-700 leading-relaxed">江苏省 南京市 鼓楼区 汉中门大街 300 号 某某办公大厦 18 楼 A1 座</p>
                      </div>
                   </div>
                </div>

              </div>

              {/* 商品详情大表 (复杂结构) */}
              <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white sticky left-0">
                   <h4 className="text-sm font-black text-slate-800 flex items-center gap-2">
                     <span className="w-1.5 h-5 bg-blue-600 rounded-full"></span>
                     商品清单明细 ({2} 件)
                   </h4>
                   <button className="text-[10px] font-black text-blue-600 uppercase tracking-[2px] hover:underline">批量同步物流</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left whitespace-nowrap min-w-[3200px]">
                    <thead className="bg-[#fcfdfe] border-b border-slate-100">
                      <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        <th className="px-6 py-5 sticky left-0 bg-[#fcfdfe] z-10 shadow-[2px_0_5px_rgba(0,0,0,0.02)]">操作区</th>
                        <th className="px-6 py-5">商品名称</th>
                        <th className="px-6 py-5">促销类型</th>
                        <th className="px-6 py-5">商品货号</th>
                        <th className="px-6 py-5">规格码</th>
                        <th className="px-6 py-5">规格描述</th>
                        <th className="px-6 py-5">主图资产</th>
                        <th className="px-6 py-5">数量</th>
                        <th className="px-6 py-5">销售单价</th>
                        <th className="px-6 py-5">总价</th>
                        <th className="px-6 py-5">实付单价</th>
                        <th className="px-6 py-5">实付合计</th>
                        <th className="px-6 py-5">优惠额</th>
                        <th className="px-6 py-5">成本单价</th>
                        <th className="px-6 py-5">成本合计</th>
                        <th className="px-6 py-5">单价 (含运)</th>
                        <th className="px-6 py-5">总价 (含运)</th>
                        <th className="px-6 py-5">商品备注</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 font-bold">
                      {[1, 2].map(prod => (
                        <tr key={prod} className="hover:bg-blue-50/10 transition-colors group text-xs text-slate-600">
                          <td className="px-6 py-4 sticky left-0 bg-white group-hover:bg-[#fbfcfe] z-10 transition-colors">
                            <div className="flex gap-2">
                              <button className="px-3 py-1 bg-blue-600 text-white rounded-lg font-black text-[10px] shadow-sm hover:bg-blue-700 transition-all active:scale-95">发货</button>
                              <button className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg font-black text-[10px] hover:bg-slate-200 transition-all">编辑</button>
                              <button className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg font-black text-[10px] hover:bg-emerald-100 transition-all">查询</button>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-slate-800 font-black max-w-[400px] truncate">演示商品名称 {prod === 1 ? '戴森(Dyson) HD15 吹风机 礼盒装' : 'SK-II 神仙水 精华露'}</td>
                          <td className="px-6 py-4"><span className="bg-orange-50 text-orange-600 px-2 py-0.5 rounded-md">满减优惠</span></td>
                          <td className="px-6 py-4 font-mono">SKU-99881-0{prod}</td>
                          <td className="px-6 py-4 font-mono text-slate-400">6901234567</td>
                          <td className="px-6 py-4">颜色:亮蓝色;容量:500ml</td>
                          <td className="px-6 py-4">
                            <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden border border-slate-100 shadow-sm"><img src={`https://picsum.photos/seed/pdet${prod}/100/100`} className="w-full h-full object-cover" /></div>
                          </td>
                          <td className="px-6 py-4 text-slate-800 font-black">x 1</td>
                          <td className="px-6 py-4 tracking-tighter">¥ 1,280.00</td>
                          <td className="px-6 py-4 tracking-tighter text-slate-800">¥ 1,280.00</td>
                          <td className="px-6 py-4 tracking-tighter text-emerald-600">¥ 1,150.00</td>
                          <td className="px-6 py-4 tracking-tighter text-emerald-600 font-black">¥ 1,150.00</td>
                          <td className="px-6 py-4 text-rose-500">- ¥ 130.00</td>
                          <td className="px-6 py-4 tracking-tighter">¥ 850.00</td>
                          <td className="px-6 py-4 tracking-tighter">¥ 850.00</td>
                          <td className="px-6 py-4 tracking-tighter italic">¥ 1,156.00</td>
                          <td className="px-6 py-4 tracking-tighter italic">¥ 1,156.00</td>
                          <td className="px-6 py-4 text-slate-400">无备注项</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            {/* 底部控制 */}
            <div className="p-8 border-t border-slate-200 bg-white shrink-0 flex justify-end gap-3">
              <button className="px-8 py-3 bg-slate-100 text-slate-600 rounded-2xl font-black text-sm hover:bg-slate-200 transition-all active:scale-95">整单撤销并关闭</button>
              <button onClick={() => setIsDetailsModalOpen(false)} className="px-14 py-3 bg-blue-600 text-white rounded-2xl font-black text-sm shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95">确认完成查看</button>
            </div>
          </div>
        </div>
      )}

      {/* 滚动样式注入 */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
      `}</style>
    </div>
  );
};

export default OrderQuery;
