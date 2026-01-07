
import React, { useState } from 'react';
import { Group } from '../types';

const Groups: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [groups, setGroups] = useState<Group[]>([
    { id: '1', name: 'مجموعة العباقرة', schedule: ['الأحد 4:00 م', 'الأربعاء 4:00 م'], costPerLecture: 50, studentsCount: 45 },
    { id: '2', name: 'مجموعة المتفوقين', schedule: ['الإثنين 6:00 م', 'الخميس 6:00 م'], costPerLecture: 60, studentsCount: 38 },
    { id: '3', name: 'مجموعة الأمل', schedule: ['السبت 10:00 ص', 'الثلاثاء 10:00 ص'], costPerLecture: 45, studentsCount: 52 },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">إدارة المجموعات</h2>
          <p className="text-gray-500">إضافة وتعديل مجموعات الدراسة والمواعيد</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-main text-white px-6 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
        >
          <i className="fas fa-plus"></i>
          إضافة مجموعة جديدة
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((group) => (
          <div key={group.id} className="bg-white dark:bg-neutral-800 rounded-2xl border border-gray-100 dark:border-neutral-700 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="p-5">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-xl">{group.name}</h3>
                <div className="flex gap-2">
                  <button className="text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 p-2 rounded-lg transition-colors"><i className="fas fa-pen-to-square"></i></button>
                  <button className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-lg transition-colors"><i className="fas fa-trash-can"></i></button>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                  <i className="fas fa-calendar-days w-5 text-center text-main"></i>
                  <span>{group.schedule.join(' | ')}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                  <i className="fas fa-user-group w-5 text-center text-main"></i>
                  <span>{group.studentsCount} طالب مسجل</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                  <i className="fas fa-money-bill-1 w-5 text-center text-main"></i>
                  <span>{group.costPerLecture} ج.م للحصة</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-second text-white py-2 rounded-lg text-sm font-semibold hover:bg-opacity-90 transition-all">
                  مشاهدة الطلاب
                </button>
                <button className="px-4 border border-main text-main py-2 rounded-lg text-sm font-semibold hover:bg-main hover:text-white transition-all">
                  + طالب
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Basic Modal Simulation */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-neutral-800 w-full max-w-lg rounded-2xl shadow-2xl animate-scaleIn">
            <div className="p-6 border-b border-gray-100 dark:border-neutral-700 flex justify-between items-center">
              <h3 className="text-xl font-bold">إضافة مجموعة جديدة</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><i className="fas fa-xmark fa-xl"></i></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">اسم المجموعة</label>
                <input type="text" className="w-full bg-gray-50 dark:bg-neutral-700 border border-gray-200 dark:border-neutral-600 rounded-xl px-4 py-2 outline-none focus:border-main transition-colors" placeholder="مثال: مجموعة الفيزياء" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">سعر الحصة (ج.م)</label>
                  <input type="number" className="w-full bg-gray-50 dark:bg-neutral-700 border border-gray-200 dark:border-neutral-600 rounded-xl px-4 py-2 outline-none focus:border-main transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">عدد الطلاب الأقصى</label>
                  <input type="number" className="w-full bg-gray-50 dark:bg-neutral-700 border border-gray-200 dark:border-neutral-600 rounded-xl px-4 py-2 outline-none focus:border-main transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">المواعيد الأسبوعية</label>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <select className="flex-1 bg-gray-50 dark:bg-neutral-700 border border-gray-200 dark:border-neutral-600 rounded-xl px-4 py-2">
                      <option>السبت</option><option>الأحد</option><option>الإثنين</option><option>الثلاثاء</option><option>الأربعاء</option><option>الخميس</option><option>الجمعة</option>
                    </select>
                    <input type="time" className="bg-gray-50 dark:bg-neutral-700 border border-gray-200 dark:border-neutral-600 rounded-xl px-4 py-2" />
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 flex gap-3">
              <button className="flex-1 bg-main text-white py-3 rounded-xl font-bold shadow-lg" onClick={() => setShowModal(false)}>حفظ البيانات</button>
              <button className="flex-1 bg-gray-100 dark:bg-neutral-700 text-gray-600 dark:text-gray-300 py-3 rounded-xl font-bold" onClick={() => setShowModal(false)}>إلغاء</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Groups;
