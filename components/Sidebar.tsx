
import React from 'react';
import { NavLink } from 'react-router-dom';

interface SidebarProps {
  collapsed: boolean;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onLogout }) => {
  const navItems = [
    { path: '/', label: 'الرئيسية', icon: 'fa-gauge' },
    { path: '/groups', label: 'المجموعات', icon: 'fa-users-rectangle' },
    { path: '/exams', label: 'الامتحانات', icon: 'fa-file-signature' },
    { path: '/attendance', label: 'تسجيل الحضور', icon: 'fa-qrcode' },
    { path: '/absence', label: 'غياب المجموعات', icon: 'fa-calendar-xmark' },
    { path: '/payments', label: 'تسجيل الدفع', icon: 'fa-money-bill-transfer' },
  ];

  return (
    <aside 
      className={`fixed top-0 right-0 h-full bg-main transition-all duration-300 z-50 flex flex-col shadow-xl ${collapsed ? 'w-16' : 'w-64'}`}
      style={{ backgroundColor: 'var(--main-color)' }}
    >
      <div className="flex items-center justify-center h-20 border-b border-white/10">
        <img 
          src="https://ro-s.net/img/logo.png" 
          alt="Logo" 
          className={`transition-all duration-300 ${collapsed ? 'w-10 h-10' : 'w-16 h-16'}`} 
        />
        {!collapsed && <span className="mr-3 text-white font-bold text-lg">لوحة الإدارة</span>}
      </div>

      <nav className="flex-1 mt-6 px-2 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center p-3 rounded-lg transition-colors duration-200 group ${
                isActive ? 'bg-white/20 text-white shadow-inner' : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <i className={`fas ${item.icon} w-6 text-center text-xl`}></i>
            {!collapsed && <span className="mr-4 font-medium">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={onLogout}
        className="m-2 p-3 flex items-center text-red-200 hover:bg-red-900/40 rounded-lg transition-all"
      >
        <i className="fas fa-right-from-bracket w-6 text-center text-xl"></i>
        {!collapsed && <span className="mr-4 font-medium">تسجيل الخروج</span>}
      </button>
    </aside>
  );
};

export default Sidebar;
