import Link from 'next/link';

const lessons = [
  { id: 1, title: 'التعرف على واجهة العمل', desc: 'شريط الأدوات، الصفوف، والأعمدة' },
  { id: 2, title: 'إدخال البيانات والخلايا', desc: 'الكتابة، التعديل، والحذف' },
  { id: 3, title: 'تنسيق الجداول', desc: 'الألوان، الخطوط، والحدود' },
  { id: 4, title: 'العمليات الحسابية البسيطة', desc: 'الجمع والطرح وعلامة (=)' },
];

export default function UnitOne() {
  return (
    <div className="min-h-screen p-8 bg-white text-right" dir="rtl">
      <h1 className="text-3xl font-bold text-slate-900 mb-8 border-r-4 border-excel-green pr-4">الوحدة الأولي: أساسيات Excel</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {lessons.map((lesson) => (
          <Link href={`/unit1/lesson${lesson.id}`} key={lesson.id} className="card-hover border border-slate-200 p-6 rounded-2xl hover:border-excel-green bg-white shadow-sm">
            <h3 className="text-xl font-bold text-excel-green mb-2">الدرس {lesson.id}</h3>
            <p className="text-slate-700 font-medium">{lesson.title}</p>
            <p className="text-slate-500 text-sm mt-1">{lesson.desc}</p>
          </Link>
        ))}
      </div>
      <div className="mt-10">
        <Link href="/unit1/exame" className="block w-full text-center bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-excel-green transition-colors">انتقل لاختبار الوحدة الأولى</Link>
      </div>
    </div>
  );
}