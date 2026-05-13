
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';
import { StatCardProps } from '../types';
import { COLORS } from '../constants';

const data = [
  { name: '00:00', orders: 400, revenue: 2400 },
  { name: '04:00', orders: 300, revenue: 1398 },
  { name: '08:00', orders: 900, revenue: 9800 },
  { name: '12:00', orders: 1200, revenue: 15000 },
  { name: '16:00', orders: 1500, revenue: 18000 },
  { name: '20:00', orders: 1100, revenue: 12000 },
  { name: '23:59', orders: 600, revenue: 7000 },
];

const pieData = [
  { name: '数码', value: 400 },
  { name: '美妆', value: 300 },
  { name: '服饰', value: 300 },
  { name: '食品', value: 200 },
];

const PIE_COLORS = [COLORS.primary, COLORS.success, COLORS.accent, '#f59e0b'];

const StatCard: React.FC<StatCardProps> = ({ title, value, trend, icon, color }) => (
  <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group relative overflow-hidden">
    <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-5 group-hover:scale-110 transition-transform`} style={{ backgroundColor: color }}></div>
    <div className="flex justify-between items-start mb-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg`} style={{ backgroundColor: color }}>
        <i className={`fa-solid ${icon} text-lg`}></i>
      </div>
      <div className={`flex items-center gap-1 text-sm font-bold ${trend >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
        <i className={`fa-solid ${trend >= 0 ? 'fa-arrow-trend-up' : 'fa-arrow-trend-down'}`}></i>
        {Math.abs(trend)}%
      </div>
    </div>
    <p className="text-slate-500 text-sm font-medium">{title}</p>
    <h3 className="text-2xl font-black text-slate-800 mt-1">{value}</h3>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Welcome Section */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-600 to-blue-800 p-8 text-white shadow-2xl shadow-blue-200 grid-bg animate-flow">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-black">早安, 超级管理员! 👋</h1>
            <p className="opacity-80 max-w-lg">您的电商平台目前运行状态良好。过去 24 小时内，交易额增长了 12.5%，新增会员 1,240 名。继续保持！</p>
            <div className="flex gap-4 mt-6">
              <button className="bg-white text-blue-600 px-6 py-2.5 rounded-xl font-bold hover:shadow-lg transition-all active:scale-95">查看实时报表</button>
              <button className="bg-blue-500/30 backdrop-blur-md border border-white/20 px-6 py-2.5 rounded-xl font-bold hover:bg-blue-500/50 transition-all">发布新品</button>
            </div>
          </div>
          <div className="hidden lg:grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 w-40 text-center">
              <p className="text-[10px] uppercase font-bold opacity-60">实时流量</p>
              <p className="text-2xl font-black">4,231</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 w-40 text-center">
              <p className="text-[10px] uppercase font-bold opacity-60">响应速度</p>
              <p className="text-2xl font-black">120ms</p>
            </div>
          </div>
        </div>
        {/* Abstract shapes */}
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="今日总营收" value="¥ 124,500.00" trend={12.5} icon="fa-wallet" color={COLORS.primary} />
        <StatCard title="累计订单量" value="3,842" trend={8.2} icon="fa-cart-shopping" color={COLORS.success} />
        <StatCard title="活跃客户" value="15,200" trend={-2.4} icon="fa-users" color={COLORS.accent} />
        <StatCard title="待处理发货" value="156" trend={15.0} icon="fa-truck-fast" color="#f59e0b" />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Revenue Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-black text-slate-800 text-lg flex items-center gap-2">
              <span className="w-1.5 h-6 bg-blue-600 rounded-full"></span>
              交易趋势概览
            </h3>
            <div className="flex bg-slate-100 p-1 rounded-lg">
              <button className="px-4 py-1.5 text-xs font-bold bg-white rounded-md shadow-sm">今日</button>
              <button className="px-4 py-1.5 text-xs font-bold text-slate-500 hover:text-slate-700">近7日</button>
              <button className="px-4 py-1.5 text-xs font-bold text-slate-500 hover:text-slate-700">近30日</button>
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.2}/>
                    <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{ stroke: COLORS.primary, strokeWidth: 2 }}
                />
                <Area type="monotone" dataKey="revenue" stroke={COLORS.primary} strokeWidth={4} fillOpacity={1} fill="url(#colorRevenue)" />
                <Area type="monotone" dataKey="orders" stroke={COLORS.success} strokeWidth={4} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Share Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-black text-slate-800 text-lg mb-6 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-purple-600 rounded-full"></span>
            类目销售比例
          </h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-3">
            {pieData.map((item, idx) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: PIE_COLORS[idx] }}></div>
                  <span className="text-sm font-medium text-slate-600">{item.name}</span>
                </div>
                <span className="text-sm font-black text-slate-800">{((item.value / 1200) * 100).toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-black text-slate-800 text-lg">实时交易看板</h3>
          <button className="text-sm font-bold text-blue-600 hover:underline">查看全部订单</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">订单编号</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">商品</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">买家</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">交易额</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">状态</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { id: 'ORD-20240501-01', prod: 'iPhone 15 Pro Max', buyer: '张三', amount: '¥ 9,999.00', status: '已支付', statusColor: 'bg-emerald-100 text-emerald-700' },
                { id: 'ORD-20240501-02', prod: 'SK-II 神仙水 230ml', buyer: '李丽', amount: '¥ 1,540.00', status: '待发货', statusColor: 'bg-amber-100 text-amber-700' },
                { id: 'ORD-20240501-03', prod: '索尼 WH-1000XM5', buyer: '王五', amount: '¥ 2,499.00', status: '运送中', statusColor: 'bg-blue-100 text-blue-700' },
                { id: 'ORD-20240501-04', prod: '戴森 HD15 吹风机', buyer: '赵敏', amount: '¥ 2,999.00', status: '已退款', statusColor: 'bg-slate-100 text-slate-600' },
              ].map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-slate-800">{row.id}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{row.prod}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{row.buyer}</td>
                  <td className="px-6 py-4 text-sm font-black text-slate-800">{row.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${row.statusColor}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:text-blue-800 font-bold text-xs">详情</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
