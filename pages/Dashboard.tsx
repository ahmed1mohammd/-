
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Dashboard: React.FC = () => {
  const stats = [
    { label: 'إجمالي الطلاب', value: '450', icon: 'fa-user-graduate', color: 'bg-primary', footer: '+12% منذ الشهر الماضي' },
    { label: 'فلوس الحصص', value: '12,400 ج.م', icon: 'fa-money-bill-trend-up', color: 'bg-success', footer: 'تم تحصيل 85%' },
    { label: 'عدد المجموعات', value: '14', icon: 'fa-users', color: 'bg-warning', footer: 'مجموعات نشطة حالياً' },
    { label: 'عدد الامتحانات', value: '28', icon: 'fa-clipboard-check', color: 'bg-info', footer: 'تم إجراؤها هذا الفصل' },
  ];

  const chartData = [
    { name: 'الأحد', attendance: 340 },
    { name: 'الإثنين', attendance: 410 },
    { name: 'الثلاثاء', attendance: 290 },
    { name: 'الأربعاء', attendance: 380 },
    { name: 'الخميس', attendance: 420 },
    { name: 'الجمعة', attendance: 100 },
    { name: 'السبت', attendance: 350 },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Stats Section with Bootstrap Cards */}
      <div className="row g-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="col-md-6 col-lg-3">
            <div className={`card h-100 border-0 shadow-sm transition-transform hover:-translate-y-1`}>
              <div className="card-body p-4">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className={`p-3 rounded-circle text-white ${stat.color} bg-opacity-75`}>
                    <i className={`fas ${stat.icon} fa-xl`}></i>
                  </div>
                  <div className="text-end">
                    <p className="text-muted small mb-1">{stat.label}</p>
                    <h3 className="fw-bold mb-0">{stat.value}</h3>
                  </div>
                </div>
                <hr className="my-2 opacity-25" />
                <p className="small text-muted mb-0">
                  <i className="fas fa-arrow-up-right-dots me-1 text-success"></i>
                  {stat.footer}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Attendance Chart */}
        <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-neutral-700">
          <div className="flex justify-between items-center mb-6">
            <h4 className="font-bold text-lg">إحصائيات الحضور الأسبوعية</h4>
            <select className="bg-gray-50 dark:bg-neutral-700 border-0 rounded-lg text-sm p-2 outline-none">
              <option>هذا الأسبوع</option>
              <option>الأسبوع الماضي</option>
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#88888822" />
                <XAxis dataKey="name" fontSize={12} axisLine={false} tickLine={false} />
                <YAxis fontSize={12} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: '#88888811'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="attendance" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#16423C' : '#6A9C89'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activities List */}
        <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-neutral-700">
          <h4 className="font-bold text-lg mb-6">آخر النشاطات</h4>
          <div className="space-y-4">
            {[
              { text: 'تم تسجيل حضور 25 طالباً في مجموعة "العباقرة"', time: 'منذ 10 دقائق', icon: 'fa-check-circle', color: 'text-green-500' },
              { text: 'تم إضافة امتحان جديد لمجموعة "المتفوقين"', time: 'منذ ساعة', icon: 'fa-plus-circle', color: 'text-blue-500' },
              { text: 'قام الطالب أحمد محمد بدفع مصروفات الحصة', time: 'منذ ساعتين', icon: 'fa-wallet', color: 'text-amber-500' },
              { text: 'تم تعديل موعد مجموعة "الأمل"', time: 'منذ 5 ساعات', icon: 'fa-clock', color: 'text-purple-500' },
            ].map((activity, i) => (
              <div key={i} className="flex items-start gap-4 p-3 hover:bg-gray-50 dark:hover:bg-neutral-700 rounded-xl transition-colors cursor-default">
                <div className={`mt-1 ${activity.color}`}>
                  <i className={`fas ${activity.icon}`}></i>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{activity.text}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-sm text-main font-semibold hover:underline">
            عرض كل النشاطات
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
