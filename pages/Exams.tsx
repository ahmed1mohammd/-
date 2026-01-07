
import React, { useState } from 'react';

const Exams: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'exams' | 'grades'>('exams');

  const exams = [
    { id: '1', title: 'اختبار نصف الشهر - أكتوبر', group: 'مجموعة العباقرة', date: '2023-10-15', average: '82%' },
    { id: '2', title: 'كويز المفاهيم الأساسية', group: 'مجموعة المتفوقين', date: '2023-10-18', average: '75%' },
    { id: '3', title: 'الاختبار الشهري الشامل', group: 'مجموعة الأمل', date: '2023-10-20', average: '---' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">إدارة الامتحانات والنتائج</h2>
          <p className="text-gray-500">متابعة مستوى الطلاب الأكاديمي</p>
        </div>
        <button className="bg-main text-white px-6 py-2 rounded-xl shadow-lg flex items-center gap-2">
          <i className="fas fa-file-circle-plus"></i>
          إضافة امتحان جديد
        </button>
      </div>

      <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-sm border border-gray-100 dark:border-neutral-700 overflow-hidden">
        <div className="flex border-b border-gray-100 dark:border-neutral-700">
          <button 
            onClick={() => setActiveTab('exams')}
            className={`flex-1 py-4 font-bold text-sm transition-all ${activeTab === 'exams' ? 'text-main border-b-2 border-main' : 'text-gray-400 hover:text-gray-600'}`}
          >
            الامتحانات المضافة
          </button>
          <button 
            onClick={() => setActiveTab('grades')}
            className={`flex-1 py-4 font-bold text-sm transition-all ${activeTab === 'grades' ? 'text-main border-b-2 border-main' : 'text-gray-400 hover:text-gray-600'}`}
          >
            رفع الدرجات يدوياً
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'exams' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {exams.map((exam) => (
                <div key={exam.id} className="p-5 border border-gray-100 dark:border-neutral-700 rounded-2xl hover:border-main transition-colors group">
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-four/20 text-main text-xs font-bold px-2 py-1 rounded">
                      {exam.group}
                    </span>
                    <i className="fas fa-ellipsis-vertical text-gray-300"></i>
                  </div>
                  <h4 className="font-bold text-lg mb-2">{exam.title}</h4>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span><i className="fas fa-calendar-day ml-1"></i> {exam.date}</span>
                    <span><i className="fas fa-chart-line ml-1"></i> متوسط: {exam.average}</span>
                  </div>
                  <button className="w-full py-2 bg-gray-50 dark:bg-neutral-700 rounded-lg text-sm font-semibold group-hover:bg-main group-hover:text-white transition-all">
                    عرض تقرير النتائج
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-2">اختر الامتحان</label>
                  <select className="w-full bg-gray-50 dark:bg-neutral-700 border-0 rounded-xl px-4 py-3 outline-none">
                    <option>اختر من القائمة...</option>
                    {exams.map(e => <option key={e.id}>{e.title}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">رفع ملف إكسيل (اختياري)</label>
                  <input type="file" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-main file:text-white hover:file:bg-opacity-80" />
                </div>
              </div>
              
              <div className="border border-gray-100 dark:border-neutral-700 rounded-2xl overflow-hidden">
                <table className="w-full text-right">
                  <thead className="bg-gray-50 dark:bg-neutral-700/50 text-gray-500 text-xs">
                    <tr>
                      <th className="px-6 py-3">كود الطالب</th>
                      <th className="px-6 py-3">الاسم الكامل</th>
                      <th className="px-6 py-3">الدرجة (من 100)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 dark:divide-neutral-700">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <tr key={i}>
                        <td className="px-6 py-3 font-mono text-sm">ST00{i}</td>
                        <td className="px-6 py-3 text-sm">اسم طالب افتراضي رقم {i}</td>
                        <td className="px-6 py-3">
                          <input type="number" className="w-20 bg-gray-100 dark:bg-neutral-700 border-0 rounded px-2 py-1 outline-none focus:ring-1 ring-main" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button className="bg-main text-white px-8 py-3 rounded-xl font-bold shadow-lg">حفظ الدرجات</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Exams;
