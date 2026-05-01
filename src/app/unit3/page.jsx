import Link from 'next/link';

const lessons = [
  { id: 1, title: 'تنظيم وترتيب البيانات', desc: 'Sort & Filter' },
  { id: 2, title: 'الرسوم البيانية', desc: 'تحويل الأرقام إلى صور توضيحية' },
  { id: 3, title: 'تطبيقات عملية', desc: 'إدارة المصروفات والفواتير' },
  { id: 4, title: 'العمل والربح', desc: 'Data Entry & Freelancing' },
];

export default function UnitThree() {
  return (
    <div className="min-h-screen p-8 bg-white text-right" dir="rtl">
      <h1 className="text-3xl font-bold text-slate-900 mb-8 border-r-4 border-excel-green pr-4">الوحدة الثالثة: Excel في الحياة والعمل</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {lessons.map((lesson) => (
          <Link href={`/unit3/lesson${lesson.id}`} key={lesson.id} className="card-hover border border-slate-100 p-6 rounded-2xl bg-white shadow-sm hover:border-excel-green">
            <h3 className="text-xl font-bold text-excel-green mb-2">الدرس {lesson.id}</h3>
            <p className="text-slate-800 font-bold">{lesson.title}</p>
            <p className="text-slate-500 text-sm">{lesson.desc}</p>
          </Link>
        ))}
      </div>
      <Link href="/unit3/exame" className="block w-full text-center bg-slate-900 text-white py-4 rounded-xl font-bold mt-10">اختبار الوحدة الثالثة</Link>
    </div>
  );
}