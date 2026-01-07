
import React from 'react';

interface HeaderProps {
  toggleSidebar: () => void;
  toggleTheme: () => void;
  isDarkMode: boolean;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar, toggleTheme, isDarkMode }) => {
  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 shadow-sm sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 hover:bg-gray-100 dark:hover:bg-neutral-700 rounded-lg transition-colors text-main"
        >
          <i className="fas fa-bars-staggered text-xl"></i>
        </button>
        <h1 className="text-xl font-bold text-main dark:text-four-color hidden sm:block">
          أهلاً بك في النظام الدراسي
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={toggleTheme}
          className="p-2 w-10 h-10 flex items-center justify-center rounded-full border border-gray-200 dark:border-neutral-600 hover:shadow-md transition-all text-neutral-600 dark:text-neutral-300"
          title={isDarkMode ? 'الوضع الفاتح' : 'الوضع المظلم'}
        >
          <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
        </button>
        
        <div className="flex items-center gap-2 border-r pr-4 dark:border-neutral-700">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold leading-none mb-1">المدير العام</p>
            <p className="text-xs text-neutral-500">مشرف النظام</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-second flex items-center justify-center text-white font-bold">
            M
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
