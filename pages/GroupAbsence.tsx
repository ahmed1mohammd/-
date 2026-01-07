
import React from 'react';

const GroupAbsence: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">تتبع الغياب الأسبوعي</h2>
          <p className="text-gray-500">نظرة عامة على حضور المجموعات خلال الأسبوع</p>
        </div>
        <div className="flex gap-3">
          <select className="bg-white dark:bg-neutral-800 border-gray-200 dark:border-neutral-700 rounded-xl px-4 py-2 shadow-sm text-sm outline-none">
            <option>مجموعة العباقرة</option>
            <option>مجموعة المتفوقين</option>
          </select>
          <button className="bg-main text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg">تحديث</button>
        </div>
      </div>

      <div className="bg-white dark:bg-neutral-800 rounded-3xl shadow-sm border border-gray-100 dark:border-neutral-700 overflow-hidden">
        <div className="p-6 overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="border-b border-gray-100 dark:border-neutral-700">
                <th className="py-4 px-4 sticky right-0 bg-white dark:bg-neutral-800 z-10 w-48">اسم الطالب</th>
                <th className="py-4 px-2 text-center text-xs font-bold text-gray-400">السبت</th>
                <th className="py-4 px-2 text-center text-xs font-bold text-gray-400">الأحد</th>
                <th className="py-4 px-2 text-center text-xs font-bold text-gray-400">الإثنين</th>
                <th className="py-4 px-2 text-center text-xs font-bold text-gray-400">الثلاثاء</th>
                <th className="py-4 px-2 text-center text-xs font-bold text-gray-400">الأربعاء</th>
                <th className="py-4 px-2 text-center text-xs font-bold text-gray-400">الخميس</th>
                <th className="py-4 px-4 text-center text-xs font-bold text-main">النسبة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-neutral-700">
              {[
                { name: 'يوسف علاء الدين', days: ['-', 'P', '-', '-', 'P', '-', '-'], rate: '100%' },
                { name: 'مريم صبحي إمام', days: ['-', 'A', '-', '-', 'P', '-', '-'], rate: '50%' },
                { name: 'حمزة خالد محمود', days: ['-', 'P', '-', '-', 'A', '-', '-'], rate: '50%' },
                { name: 'ليلى هاني فؤاد', days: ['-', 'P', '-', '-', 'P', '-', '-'], rate: '100%' },
                { name: 'عمر ياسر نصر', days: ['-', 'A', '-', '-', 'A', '-', '-'], rate: '0%' },
              ].map((student, idx) => (
                <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-neutral-700/20 transition-colors">
                  <td className="py-4 px-4 font-semibold text-sm sticky right-0 bg-white dark:bg-neutral-800 z-10">{student.name}</td>
                  {student.days.map((day, dIdx) => (
                    <td key={dIdx} className="py-4 px-2 text-center">
                      {day === 'P' ? (
                        <span className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto text-xs font-bold"><i className="fas fa-check"></i></span>
                      ) : day === 'A' ? (
                        <span className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto text-xs font-bold"><i className="fas fa-xmark"></i></span>
                      ) : (
                        <span className="text-gray-200">-</span>
                      )}
                    </td>
                  ))}
                  <td className="py-4 px-4 text-center">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${student.rate === '100%' ? 'bg-green-100 text-green-700' : student.rate === '0%' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                      {student.rate}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-6 bg-gray-50 dark:bg-neutral-700/30 flex items-center gap-6 text-xs text-gray-500">
           <div className="flex items-center gap-2">
             <span className="w-3 h-3 bg-green-500 rounded-full"></span> حاضر (P)
           </div>
           <div className="flex items-center gap-2">
             <span className="w-3 h-3 bg-red-500 rounded-full"></span> غائب (A)
           </div>
           <div className="flex items-center gap-2">
             <span className="text-gray-300">-</span> ليس لديه حصة
           </div>
        </div>
      </div>
    </div>
  );
};

export default GroupAbsence;
