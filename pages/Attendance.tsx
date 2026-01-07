
import React, { useState } from 'react';

const Attendance: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState('1');
  const [attendanceLog, setAttendanceLog] = useState([
    { id: '1', name: 'أحمد محمود علي', time: '04:05 م', status: 'حاضر', method: 'QR' },
    { id: '2', name: 'سارة يوسف إبراهيم', time: '04:12 م', status: 'حاضر', method: 'بحث' },
    { id: '3', name: 'ياسين كمال', time: '04:15 م', status: 'حاضر', method: 'QR' },
  ]);

  const handleScanToggle = () => {
    setIsScanning(!isScanning);
    if (!isScanning) {
      // Simulation of a successful scan after 2 seconds
      setTimeout(() => {
        setIsScanning(false);
        const newRecord = { 
          id: (attendanceLog.length + 1).toString(), 
          name: 'طالب ماسح QR', 
          time: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }), 
          status: 'حاضر' as const, 
          method: 'QR' 
        };
        setAttendanceLog([newRecord, ...attendanceLog]);
      }, 2000);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">تسجيل الحضور اليومي</h2>
        <div className="flex gap-2">
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            مباشر الآن
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Registration Controls */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-neutral-700">
            <label className="block text-sm font-semibold mb-2">المجموعة الحالية</label>
            <select 
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
              className="w-full bg-gray-50 dark:bg-neutral-700 border-0 rounded-xl px-4 py-3 outline-none mb-6 font-semibold"
            >
              <option value="1">مجموعة العباقرة (4:00 م)</option>
              <option value="2">مجموعة المتفوقين (6:00 م)</option>
            </select>

            <div className="space-y-4">
              <button 
                onClick={handleScanToggle}
                className={`w-full py-8 rounded-2xl flex flex-col items-center justify-center gap-4 transition-all border-2 border-dashed ${isScanning ? 'bg-amber-50 border-amber-400 text-amber-700 animate-pulse' : 'bg-main/5 border-main/20 text-main hover:bg-main/10'}`}
              >
                <i className={`fas ${isScanning ? 'fa-spinner fa-spin' : 'fa-qrcode'} text-5xl`}></i>
                <span className="font-bold text-lg">{isScanning ? 'جاري فحص الرمز...' : 'فتح ماسح QR'}</span>
              </button>

              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <i className="fas fa-search text-gray-400"></i>
                </div>
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-neutral-700 border-0 rounded-xl pr-12 pl-4 py-4 outline-none focus:ring-2 ring-main transition-all" 
                  placeholder="بحث برقم الهاتف أو الكود..." 
                />
              </div>

              <button className="w-full bg-second text-white py-3 rounded-xl font-bold shadow-lg flex items-center justify-center gap-2">
                <i className="fas fa-check"></i>
                تسجيل يدوي
              </button>
            </div>
          </div>

          <div className="bg-four bg-opacity-20 p-6 rounded-2xl border border-four border-opacity-30">
            <h4 className="font-bold mb-3">ملخص الجلسة</h4>
            <div className="flex justify-between text-sm py-2 border-b border-four border-opacity-20">
              <span>إجمالي الحضور</span>
              <span className="font-bold">{attendanceLog.length}</span>
            </div>
            <div className="flex justify-between text-sm py-2">
              <span>طلاب متبقين</span>
              <span className="font-bold">12</span>
            </div>
          </div>
        </div>

        {/* Attendance Log Table */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-sm border border-gray-100 dark:border-neutral-700 overflow-hidden">
            <div className="p-6 border-b border-gray-50 dark:border-neutral-700 flex justify-between items-center">
              <h3 className="font-bold text-lg">سجل حضور اليوم</h3>
              <button className="text-sm text-main hover:underline">تحميل السجل (Excel)</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right">
                <thead className="bg-gray-50 dark:bg-neutral-700/50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">اسم الطالب</th>
                    <th className="px-6 py-4">وقت الحضور</th>
                    <th className="px-6 py-4">طريقة التسجيل</th>
                    <th className="px-6 py-4">الحالة</th>
                    <th className="px-6 py-4">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-neutral-700">
                  {attendanceLog.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50 dark:hover:bg-neutral-700/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold">{log.name}</div>
                        <div className="text-xs text-gray-500">ID: ST-00{log.id}</div>
                      </td>
                      <td className="px-6 py-4 text-sm font-mono">{log.time}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs ${log.method === 'QR' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                          {log.method}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-green-500 font-bold text-sm">
                          <i className="fas fa-circle-check ml-1"></i> {log.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button className="text-red-400 hover:text-red-600"><i className="fas fa-undo"></i></button>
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

export default Attendance;
