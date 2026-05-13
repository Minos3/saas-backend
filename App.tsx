
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './views/Login';
import Layout from './components/Layout';
import Dashboard from './views/Dashboard';
import GenericPage from './views/GenericPage';
import ProductCategory from './views/ProductCategory';
import ProductArchives from './views/ProductArchives';
import OrderQuery from './views/OrderQuery';
import RoleManagement from './views/RoleManagement';
import StaffManagement from './views/StaffManagement';
import { AuthState, User } from './types';

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>(() => {
    const saved = localStorage.getItem('saas_auth');
    return saved ? JSON.parse(saved) : { isLoggedIn: false, user: null };
  });

  useEffect(() => {
    localStorage.setItem('saas_auth', JSON.stringify(auth));
  }, [auth]);

  const handleLogin = (user: User) => {
    setAuth({ isLoggedIn: true, user });
  };

  const handleLogout = () => {
    setAuth({ isLoggedIn: false, user: null });
  };

  if (!auth.isLoggedIn) {
    return (
      <Router>
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <Layout user={auth.user} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          
          {/* Specialized System Routes */}
          <Route path="/system/roles" element={<RoleManagement />} />
          <Route path="/system/staff" element={<StaffManagement />} />
          
          {/* Specialized Product Routes */}
          <Route path="/products/category" element={<ProductCategory />} />
          <Route path="/products/archives" element={<ProductArchives />} />
          
          {/* Specialized Order Routes */}
          <Route path="/orders/query" element={<OrderQuery />} />

          {/* Fallback Generic Routes */}
          <Route path="/system/:sub" element={<GenericPage section="系统管理" />} />
          <Route path="/index-mgr/:sub" element={<GenericPage section="首页管理" />} />
          <Route path="/subpage/:sub" element={<GenericPage section="子页管理" />} />
          <Route path="/orders/:sub" element={<GenericPage section="订单管理" />} />
          <Route path="/products/:sub" element={<GenericPage section="商品管理" />} />
          <Route path="/prod-audit/:sub" element={<GenericPage section="商品信息管理" />} />
          <Route path="/cards/:sub" element={<GenericPage section="制卡管理" />} />
          <Route path="/supplier/:sub" element={<GenericPage section="供应商对账" />} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
