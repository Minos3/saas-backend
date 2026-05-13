
import { MenuItem } from './types';

export const COLORS = {
  primary: '#3b82f6', // 商务蓝
  primaryDark: '#1d4ed8',
  success: '#10b981', // 活力成长绿
  successDark: '#059669',
  accent: '#8b5cf6', // 科技智能紫
  accentDark: '#7c3aed',
  bg: '#f8fafc', // 简约灰
  border: '#e2e8f0',
};

export const MENU_CONFIG: MenuItem[] = [
  { id: 'home', label: '首页', icon: 'fa-house', path: '/' },
  {
    id: 'system', label: '系统管理', icon: 'fa-gear', path: '/system',
    children: [
      { id: 'roles', label: '角色管理', icon: 'fa-user-shield', path: '/system/roles' },
      { id: 'staff', label: '员工管理', icon: 'fa-users-gear', path: '/system/staff' },
      { id: 'customers', label: '客户管理', icon: 'fa-address-book', path: '/system/customers' },
      { id: 'params', label: '系统参数配置', icon: 'fa-sliders', path: '/system/params' },
      { id: 'captcha', label: '验证码管理', icon: 'fa-shield-halved', path: '/system/captcha' },
      { id: 'skin', label: '微信皮肤配置', icon: 'fa-palette', path: '/system/skin' },
      { id: 'dynamic', label: '小程序动态配置', icon: 'fa-mobile-screen-button', path: '/system/dynamic' },
      { id: 'download', label: '导出文档下载', icon: 'fa-cloud-arrow-down', path: '/system/download' },
    ]
  },
  {
    id: 'index-mgr', label: '首页管理', icon: 'fa-laptop-code', path: '/index-mgr',
    children: [
      { id: 'ad', label: '开屏广告配置', icon: 'fa-rectangle-ad', path: '/index-mgr/ad' },
      { id: 'home-cfg', label: '小程序首页配置', icon: 'fa-window-maximize', path: '/index-mgr/home-cfg' },
      { id: 'waterfall', label: '首页瀑布流配置', icon: 'fa-grip-vertical', path: '/index-mgr/waterfall' },
      { id: 'hot-search', label: '热门搜索', icon: 'fa-fire', path: '/index-mgr/hot-search' },
      { id: 'recommend', label: '商品推荐', icon: 'fa-thumbs-up', path: '/index-mgr/recommend' },
      { id: 'seckill-ui', label: '秒杀UI配置', icon: 'fa-clock-rotate-left', path: '/index-mgr/seckill-ui' },
    ]
  },
  {
    id: 'subpage', label: '子页管理', icon: 'fa-layer-group', path: '/subpage',
    children: [
      { id: 'components', label: '二级页组件', icon: 'fa-puzzle-piece', path: '/subpage/components' },
      { id: 'mgr', label: '二级页管理', icon: 'fa-folder-tree', path: '/subpage/mgr' },
      { id: 'carousel', label: '个人中心轮播广告', icon: 'fa-image', path: '/subpage/carousel' },
      { id: 'lottery', label: '抽奖活动', icon: 'fa-gift', path: '/subpage/lottery' },
    ]
  },
  {
    id: 'orders', label: '订单管理', icon: 'fa-cart-shopping', path: '/orders',
    children: [
      { id: 'query', label: '订单查询', icon: 'fa-magnifying-glass', path: '/orders/query' },
      { id: 'refund', label: '退款记录', icon: 'fa-file-invoice-dollar', path: '/orders/refund' },
      { id: 'pay', label: '支付查询', icon: 'fa-credit-card', path: '/orders/pay' },
      { id: 'aftersale', label: '售后退款', icon: 'fa-hand-holding-dollar', path: '/orders/aftersale' },
      { id: 'presale', label: '售前退款', icon: 'fa-receipt', path: '/orders/presale' },
    ]
  },
  {
    id: 'products', label: '商品管理', icon: 'fa-boxes-stacked', path: '/products',
    children: [
      { id: 'category', label: '商品分类管理', icon: 'fa-list-ul', path: '/products/category' },
      { id: 'archives', label: '商品档案管理', icon: 'fa-box-archive', path: '/products/archives' },
      { id: 'tags', label: '商品服务标签', icon: 'fa-tags', path: '/products/tags' },
      { id: 'seckill', label: '秒杀商品管理', icon: 'fa-bolt', path: '/products/seckill' },
      { id: 'promo-tags', label: '商品推广标签', icon: 'fa-bookmark', path: '/products/promo-tags' },
      { id: 'mapping', label: '分类对照管理', icon: 'fa-code-compare', path: '/products/mapping' },
      { id: 'groupbuy', label: '团购商品管理', icon: 'fa-people-group', path: '/products/groupbuy' },
      { id: 'blacklist', label: '商品黑名单', icon: 'fa-ban', path: '/products/blacklist' },
      { id: 'ranking', label: '商品排行设置', icon: 'fa-chart-simple', path: '/products/ranking' },
    ]
  },
  {
    id: 'prod-audit', label: '商品信息管理', icon: 'fa-clipboard-check', path: '/prod-audit',
    children: [
      { id: 'new-audit', label: '新品上架审核', icon: 'fa-plus-circle', path: '/prod-audit/new' },
      { id: 'mod-audit', label: '商品信息修改审核', icon: 'fa-edit', path: '/prod-audit/mod' },
      { id: 'price-audit', label: '商品改价审核', icon: 'fa-money-bill-wave', path: '/prod-audit/price' },
    ]
  },
  {
    id: 'cards', label: '制卡管理', icon: 'fa-id-card', path: '/cards',
    children: [
      { id: 'mgr', label: '卡管理', icon: 'fa-address-card', path: '/cards/mgr' },
      { id: 'details', label: '卡明细查询', icon: 'fa-list-check', path: '/cards/details' },
      { id: 'merchant', label: '商户卡', icon: 'fa-shop', path: '/cards/merchant' },
      { id: 'validity', label: '提货券有效期修改', icon: 'fa-calendar-day', path: '/cards/validity' },
      { id: 'rules', label: '卡规则管理', icon: 'fa-ruler-combined', path: '/cards/rules' },
    ]
  },
  {
    id: 'supplier', label: '供应商对账', icon: 'fa-handshake', path: '/supplier',
    children: [
      { id: 'audit', label: '对账单审核', icon: 'fa-stamp', path: '/supplier/audit' },
      { id: 'query', label: '对账单查询', icon: 'fa-file-lines', path: '/supplier/query' },
    ]
  }
];
