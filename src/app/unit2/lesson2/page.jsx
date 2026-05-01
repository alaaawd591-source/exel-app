import Link from 'next/link';

export default function Unit2Lesson2() {
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 text-right bg-white min-h-screen" dir="rtl">
      
      {/* مسار التنقل (Breadcrumbs) */}
      <nav className="mb-8 text-slate-500 flex items-center gap-2 text-sm">
        <Link href="/units" className="hover:text-blue-600 transition-colors">الوحدات</Link>
        <span>/</span>
        <Link href="/unit2" className="hover:text-blue-600 transition-colors">الوحدة الثانية</Link>
        <span>/</span>
        <span className="text-slate-900 font-bold">الدرس الثاني</span>
      </nav>

      {/* عنوان الدرس */}
      <header className="mb-12">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 border-r-8 border-blue-600 pr-4 leading-tight">
          🔁 الدوال الشرطية في برنامج Microsoft Excel
        </h1>
        <p className="text-xl text-slate-600 leading-relaxed font-medium pr-4">
          تعلم كيف تجعل برنامج إكسيل يتخذ القرارات الذكية بناءً على شروطك الخاصة.
        </p>
      </header>

      <div className="space-y-12">
        
        {/* مقدمة الدرس */}
        <section className="prose prose-lg max-w-none">
          <div className="p-8 rounded-4xl border-2 border-slate-100 bg-white shadow-sm">
            <p className="text-lg text-slate-700 leading-loose">
              تُستخدم **الدوال الشرطية** لاتخاذ قرارات بناءً على شرط معين، حيث تقوم بإظهار نتيجة مختلفة حسب تحقق الشرط أو عدم تحققه. وتُعد هذه الدوال من أهم الأدوات في تحليل البيانات وتنظيمها.
            </p>
          </div>
        </section>

        {/* من أين نحصل على الدوال الشرطية؟ */}
        <section className="bg-blue-50/50 p-8 rounded-[2.5rem] border-2 border-blue-100">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2">
            <span className="text-blue-600 text-3xl">🧠</span> من أين نحصل على الدوال الشرطية؟
          </h2>
          <div className="space-y-4">
            <p className="text-lg font-bold">يمكن الوصول إليها عبر الخطوات التالية:</p>
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="bg-white p-4 rounded-2xl flex-1 border border-slate-200 text-center w-full shadow-sm">
                تبويب <strong>Formulas</strong> (الصيغ)
              </div>
              <span className="text-blue-600 hidden md:block font-bold">←</span>
              <div className="bg-white p-4 rounded-2xl flex-1 border border-slate-200 text-center w-full shadow-sm">
                مجموعة <strong>Logical</strong> (منطقية)
              </div>
            </div>
          </div>
        </section>

        {/* الصورة رقم 22 */}
        <section>
          <div className="w-full rounded-3xl overflow-hidden border-4 border-slate-100 shadow-xl">
            <img 
              src="/photo/22.png" 
              alt="الدوال المنطقية والشرطية" 
              className="w-full h-auto object-cover"
            />
          </div>
        </section>

        {/* شرح الدوال التفصيلي */}
        <section className="space-y-8">
          <h2 className="text-2xl font-black text-slate-900 mb-4 flex items-center gap-2">
            <span>🛠️</span> الدوال المنطقية الأساسية:
          </h2>

          {/* دالة IF */}
          <div className="p-8 rounded-3xl border-2 border-blue-200 bg-white shadow-sm">
            <h3 className="text-xl font-bold text-blue-700 mb-4">1. دالة IF (الشرطية الأساسية)</h3>
            <p className="text-slate-600 mb-4">تنفيذ شرط معين وإظهار نتيجة حسب تحقق الشرط.</p>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-3 text-center">
              <code className="text-blue-800 font-bold">=IF(الشرط, "صحيح", "خطأ")</code>
            </div>
            <div className="bg-green-50 p-3 rounded-lg text-sm text-green-800 border-r-4 border-green-500">
               مثال: <code className="font-bold text-slate-900">=IF(A1&gt;=50,"ناجح","راسب")</code>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* دالة AND */}
            <div className="p-6 rounded-2xl border border-slate-100 bg-white shadow-sm">
              <h3 className="font-bold text-blue-600 mb-2">2. دالة AND (و)</h3>
              <p className="text-slate-500 text-sm mb-3">تحقق أكثر من شرط في نفس الوقت.</p>
              <code className="bg-slate-50 p-2 block rounded text-center text-sm font-bold">=AND(شرط1, شرط2)</code>
            </div>

            {/* دالة OR */}
            <div className="p-6 rounded-2xl border border-slate-100 bg-white shadow-sm">
              <h3 className="font-bold text-blue-600 mb-2">3. دالة OR (أو)</h3>
              <p className="text-slate-500 text-sm mb-3">تحقق شرط واحد على الأقل.</p>
              <code className="bg-slate-50 p-2 block rounded text-center text-sm font-bold">=OR(شرط1, شرط2)</code>
            </div>
          </div>

          {/* دالة NOT */}
          <div className="p-6 rounded-2xl border border-slate-100 bg-white shadow-sm">
            <h3 className="font-bold text-blue-600 mb-2">4. دالة NOT (ليس)</h3>
            <p className="text-slate-500 text-sm mb-3">عكس نتيجة الشرط (تحول الصح لخطأ والعكس).</p>
            <code className="bg-slate-50 p-2 block rounded text-center text-sm font-bold">=NOT(الشرط)</code>
          </div>
        </section>

        <footer className="bg-blue-900 text-white p-8 rounded-3xl text-center shadow-xl">
          <p className="text-lg">تُعد هذه الدوال حجر الزاوية في بناء الأنظمة المحاسبية والإدارية داخل إكسيل.</p>
        </footer>
      </div>

      {/* أزرار التنقل - تم تعديل زر الانتقال هنا */}
      <div className="mt-16 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <Link 
          href="/unit2/lesson1" 
          className="w-full md:w-auto px-10 py-4 rounded-2xl font-bold text-slate-500 border-2 border-slate-200 hover:bg-slate-50 transition-all text-center"
        >
          ← الدرس السابق: دوال الإحصاء
        </Link>

        <Link 
          href="/unit2/lesson3" 
          className="w-full md:w-auto bg-blue-600 text-white px-12 py-4 rounded-2xl font-black text-xl shadow-xl hover:bg-blue-700 transition-all text-center flex items-center justify-center gap-2"
        >
          <span>الدرس التالي</span>
          <span className="text-2xl">⮕</span>
        </Link>
      </div>
    </div>
  );
}