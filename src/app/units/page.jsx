import Link from 'next/link';

export default function UnitsMainPage() {
  const units = [
    { id: 1, title: 'الوحدة الأولى: أساسيات Excel', path: '/unit1' },
    { id: 2, title: 'الوحدة الثانية: الدوال المتقدمة', path: '/unit2' },
    { id: 3, title: 'الوحدة الثالثة: الحياة والعمل', path: '/unit3' },
  ];

  return (
    <div className="min-h-screen bg-white p-10" dir="rtl">
      <h1 className="text-4xl font-bold text-slate-900 mb-10 text-center">منصة تعلم Excel لذوي الهمم</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {units.map((unit) => (
          <Link href={unit.path} key={unit.id} className="no-underline">
            <div className="card-hover p-8 rounded-3xl bg-white text-right h-full cursor-pointer border-2 border-slate-100">
              <h2 className="text-2xl font-bold text-excel-green mb-4">{unit.title}</h2>
              <p className="text-slate-600">اضغط هنا للبدء في دروس هذه الوحدة واكتساب مهارات جديدة.</p>
              <div className="mt-6 inline-block bg-excel-green text-white px-6 py-2 rounded-full font-bold">دخول الوحدة</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}