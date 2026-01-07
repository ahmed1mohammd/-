
import React, { useState } from 'react';

const Payments: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">إدارة المدفوعات</h2>
          <p className="text-gray-500">تسجيل ومتابعة التحصيل المالي للحصص</p>
        </div>
        <div className="bg-white dark:bg-neutral-800 p-2 rounded-xl flex items-center gap-4 shadow-sm">
          <div className="text-right">
            <p className="text-xs text-gray-500">إجمالي تحصيل اليوم</p>
            <p className="font-bold text-main">3,450 ج.م</p>
          </div>
          <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
            <i className="fas fa-coins"></i>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-neutral-700 sticky top-20">
            <h4 className="font-bold mb-6">تسجيل دفعة جديدة</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">بحث عن الطالب</label>
                <div className="relative">
                  <input type="text" className="w-full bg-gray-50 dark:bg-neutral-700 border-0 rounded-xl pr-10 py-3 outline-none" placeholder="اسم أو كود الطالب..." />
                  <i className="fas fa-search absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold mb-2">المبلغ المطلوب (ج.م)</label>
                <div className="bg-main/10 text-main font-bold text-center py-3 rounded-xl text-xl">
                  50.00
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">تاريخ الحصة</label>
                <input type="date" className="w-full bg-gray-50 dark:bg-neutral-700 border-0 rounded-xl px-4 py-3 outline-none" defaultValue={new Date().toISOString().split('T')[0]} />
              </div>

              <div className="pt-4">
                <button className="w-full bg-main text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
                  تأكيد استلام المبلغ
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-sm border border-gray-100 dark:border-neutral-700 overflow-hidden">
            <div className="p-6 border-b border-gray-50 dark:border-neutral-700 flex justify-between items-center">
              <h3 className="font-bold">آخر العمليات</h3>
              <div className="flex gap-2">
                <button className="p-2 border rounded-lg text-gray-400"><i className="fas fa-filter"></i></button>
                <button className="p-2 border rounded-lg text-gray-400"><i className="fas fa-download"></i></button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right">
                <thead className="bg-gray-50 dark:bg-neutral-700/50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">الطالب</th>
                    <th className="px-6 py-4">المبلغ</th>
                    <th className="px-6 py-4">تاريخ الحصة</th>
                    <th className="px-6 py-4">توقيت الدفع</th>
                    <th className="px-6 py-4">إيصال</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-neutral-700">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <tr key={i} className="hover:bg-gray-50 dark:hover:bg-neutral-700/30">
                      <td className="px-6 py-4">
                        <div className="font-bold text-sm">محمد جابر عبد الله</div>
                        <div className="text-xs text-gray-400">مجموعة العباقرة</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-main">50 ج.م</span>
                      </td>
                      <td className="px-6 py-4 text-xs font-semibold">الاثنين 23 أكتوبر</td>
                      <td className="px-6 py-4 text-xs text-gray-500">اليوم - 12:45 م</td>
                      <td className="px-6 py-4">
                        <button className="text-second hover:text-main"><i className="fas fa-print"></i></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payments;
