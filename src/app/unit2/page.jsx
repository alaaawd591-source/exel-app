import Link from 'next/link';

const lessons = [
  { id: 1, title: 'دوال الإحصاء', desc: 'COUNT, AVERAGE, MAX, MIN' },
  { id: 2, title: 'الدوال الشرطية', desc: 'IF, AND, OR, IFERROR' },
  { id: 3, title: 'دوال البحث والنصوص', desc: 'VLOOKUP, XLOOKUP, CONCAT' },
  { id: 4, title: 'دوال التاريخ والوقت', desc: 'TODAY, NOW, DATEDIF' },
];

export default function UnitTwo() {
  return (
    <div className="min-h-screen p-8 bg-white" dir="rtl">
      <h1 className="text-3xl font-bold text-excel-dark mb-6">الوحدة الثانية: الدوال المتقدمة</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {lessons.map((lesson) => (
          <Link href={`/unit2/lesson${lesson.id}`} key={lesson.id}>
            <div className="card-hover border-2 border-slate-100 p-6 rounded-2xl bg-white shadow-sm">
              <h3 className="text-xl font-bold text-excel-green mb-2">{lesson.title}</h3>
              <p className="text-slate-600">{lesson.desc}</p>
            </div>
          </Link>
        ))}
        <Link href="/unit2/exame" className="md:col-span-2">
          <div className="bg-slate-900 text-white p-4 rounded-xl text-center font-bold hover:bg-excel-green transition-all">
            انتقل إلى اختبار الوحدة الثانية
          </div>
        </Link>
      </div>
    </div>
  );
}