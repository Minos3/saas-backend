
import React from 'react';
import { useParams } from 'react-router-dom';

interface GenericPageProps {
  section: string;
}

const GenericPage: React.FC<GenericPageProps> = ({ section }) => {
  const { sub } = useParams();

  const subTitles: Record<string, string> = {
    'roles': '角色管理',
    'staff': '员工管理',
    'customers': '客户管理',
    'params': '系统参数配置',
    'captcha': '验证码管理',
    'skin': '微信皮肤配置',
    'tags': '商品服务标签',
    'seckill': '秒杀商品管理',
    'refund': '退款记录',
    'pay': '支付查询',
  };

  const title = subTitles[sub || ''] || '模块管理';

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
            <span className="w-2 h-8 bg-blue-600 rounded-full"></span>
            {section} - {title}
          </h2>
          <p className="text-slate-500 text-sm mt-1 tracking-tight">正在进行核心业务参数的配置与维护，请确保数据准确性。</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-blue-100 transition-all active:scale-95">
          <i className="fa-solid fa-plus"></i> 新增记录
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-20 text-center space-y-4">
        <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto text-slate-300 border border-dashed border-slate-200">
          <i className="fa-solid fa-folder-open text-3xl"></i>
        </div>
        <div>
          <h3 className="text-lg font-black text-slate-800">{title} 模块</h3>
          <p className="text-slate-400 text-sm font-medium">功能正在持续迭代中，目前处于演示占位阶段。</p>
        </div>
      </div>
    </div>
  );
};

export default GenericPage;
