import Link from 'next/link';

export default function Unit2Lesson3() {
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 text-right bg-white min-h-screen" dir="rtl">
      
      {/* مسار التنقل (Breadcrumbs) */}
      <nav className="mb-8 text-slate-500 flex items-center gap-2 text-sm">
        <Link href="/units" className="hover:text-blue-600 transition-colors">الوحدات</Link>
        <span>/</span>
        <Link href="/unit2" className="hover:text-blue-600 transition-colors">الوحدة الثانية</Link>
        <span>/</span>
        <span className="text-slate-900 font-bold">الدرس الثالث</span>
      </nav>

      {/* عنوان الدرس */}
      <header className="mb-12">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 border-r-8 border-blue-600 pr-4 leading-tight">
          🔍 دوال البحث والنصوص في برنامج Microsoft Excel
        </h1>
        <p className="text-xl text-slate-600 leading-relaxed font-medium">
          أدواتك السحرية لاستخراج البيانات وتنظيم النصوص بذكاء.
        </p>
      </header>

      <div className="space-y-12">
        
        {/* مقدمة الدرس */}
        <section className="prose prose-lg max-w-none">
          <div className="p-8 rounded-4xl border-2 border-slate-100 bg-white shadow-sm">
            <p className="text-lg text-slate-700 leading-loose">
              تُستخدم **دوال البحث والنصوص** للتعامل مع البيانات النصية، والبحث عن قيم داخل الجداول، واستخراج معلومات معينة من النصوص. وتُعد هذه الدوال مهمة جدًا في تنظيم وتحليل البيانات الضخمة.
            </p>
          </div>
        </section>

        {/* من أين نحصل على الدوال؟ */}
        <section className="bg-blue-50/50 p-8 rounded-[2.5rem] border-2 border-blue-100">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2">
            <span className="text-blue-600 text-3xl">🧠</span> من أين نحصل على دوال البحث والنصوص؟
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl border border-blue-200">
               <h3 className="font-bold mb-2">🔎 دوال البحث (Lookup)</h3>
               <p className="text-sm text-slate-600">Formulas ➜ Lookup & Reference</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-blue-200">
               <h3 className="font-bold mb-2">📝 دوال النصوص (Text)</h3>
               <p className="text-sm text-slate-600">Formulas ➜ Text</p>
            </div>
          </div>
        </section>

        {/* الصورة رقم 33 */}
        <section>
          <div className="w-full rounded-3xl overflow-hidden border-4 border-slate-100 shadow-xl">
            <img 
              src="/photo/33.png" 
              alt="دوال البحث والنصوص في إكسيل" 
              className="w-full h-auto object-cover"
            />
          </div>
        </section>

        {/* أولاً: دوال البحث */}
        <section className="space-y-6">
          <h2 className="text-2xl font-black text-slate-900 mb-6 border-b-4 border-blue-200 inline-block pb-2">
            🔎 أولاً: دوال البحث
          </h2>
          
          <div className="grid grid-cols-1 gap-6">
            {/* VLOOKUP */}
            <div className="p-6 rounded-3xl border-2 border-slate-100 bg-white hover:border-blue-300 transition-all">
              <h3 className="text-xl font-bold text-blue-600 mb-2">1. دالة VLOOKUP</h3>
              <p className="text-slate-700 mb-4 font-medium">البحث عن قيمة في عمود وإرجاع نتيجة من نفس الصف.</p>
              <code className="block bg-slate-50 p-3 rounded-xl text-center font-bold text-slate-900 mb-2" dir="ltr">
                =VLOOKUP(القيمة, الجدول, رقم العمود, FALSE)
              </code>
              <p className="text-xs text-slate-400">مثال: <code dir="ltr">=VLOOKUP(A2,A1:C10,2,FALSE)</code></p>
            </div>

            {/* HLOOKUP & XLOOKUP */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-3xl border-2 border-slate-100 bg-white">
                <h3 className="font-bold text-blue-600 mb-2">2. دالة HLOOKUP</h3>
                <p className="text-sm text-slate-600 mb-3">البحث في صف بدل العمود.</p>
                <code className="block bg-slate-50 p-2 rounded text-center text-xs font-black" dir="ltr">=HLOOKUP(Value, Table, Row, FALSE)</code>
              </div>
              <div className="p-6 rounded-3xl border-2 border-slate-100 bg-white">
                <h3 className="font-bold text-blue-600 mb-2">3. دالة XLOOKUP</h3>
                <p className="text-sm text-slate-600 mb-3">بحث متقدم وسهل (إصدارات حديثة).</p>
                <code className="block bg-slate-50 p-2 rounded text-center text-xs font-black" dir="ltr">=XLOOKUP(Value, Search_Range, Result_Range)</code>
              </div>
            </div>
          </div>
        </section>

        {/* ثانياً: دوال النصوص */}
        <section className="space-y-6">
          <h2 className="text-2xl font-black text-slate-900 mb-6 border-b-4 border-blue-200 inline-block pb-2">
            📝 ثانياً: دوال النصوص
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 bg-white border-2 border-slate-50 rounded-2xl">
              <h4 className="font-bold text-blue-600">LEFT</h4>
              <p className="text-sm text-slate-600 mb-2">استخراج حروف من بداية النص.</p>
              <code className="text-xs font-black" dir="ltr">=LEFT(A1, 3)</code>
            </div>
            <div className="p-5 bg-white border-2 border-slate-50 rounded-2xl">
              <h4 className="font-bold text-blue-600">RIGHT</h4>
              <p className="text-sm text-slate-600 mb-2">استخراج حروف من نهاية النص.</p>
              <code className="text-xs font-black" dir="ltr">=RIGHT(A1, 3)</code>
            </div>
            <div className="p-5 bg-white border-2 border-slate-50 rounded-2xl">
              <h4 className="font-bold text-blue-600">MID</h4>
              <p className="text-sm text-slate-600 mb-2">استخراج جزء من وسط النص.</p>
              <code className="text-xs font-black" dir="ltr">=MID(A1, 2, 3)</code>
            </div>
            <div className="p-5 bg-white border-2 border-slate-50 rounded-2xl">
              <h4 className="font-bold text-blue-600">LEN</h4>
              <p className="text-sm text-slate-600 mb-2">حساب عدد الحروف داخل النص.</p>
              <code className="text-xs font-black" dir="ltr">=LEN(A1)</code>
            </div>
            <div className="p-5 bg-white border-2 border-slate-50 rounded-2xl md:col-span-2">
              <h4 className="font-bold text-blue-600">CONCAT</h4>
              <p className="text-sm text-slate-600 mb-2">دمج نصوص من خلايا مختلفة معاً.</p>
              <code className="text-xs font-black" dir="ltr">=CONCAT(A1, B1)</code>
            </div>
          </div>
        </section>

        {/* أهمية الدوال */}
        <section className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl">
          <h2 className="text-2xl font-black mb-6 text-center">🎯 لماذا هذه الدوال مهمة؟</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
               <div className="text-3xl mb-2">🔍</div>
               <p className="text-sm">بحث سهل</p>
            </div>
            <div>
               <div className="text-3xl mb-2">⚡</div>
               <p className="text-sm">سرعة فائقة</p>
            </div>
            <div>
               <div className="text-3xl mb-2">📝</div>
               <p className="text-sm">تنظيم النصوص</p>
            </div>
            <div>
               <div className="text-3xl mb-2">📊</div>
               <p className="text-sm">توفير الوقت</p>
            </div>
          </div>
        </section>
      </div>

      {/* أزرار التنقل */}
      <div className="mt-16 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <Link 
          href="/unit2/lesson2" 
          className="w-full md:w-auto px-10 py-4 rounded-2xl font-bold text-slate-500 border-2 border-slate-200 hover:bg-slate-50 transition-all text-center"
        >
          ← الدرس السابق: الدوال الشرطية
        </Link>

        <Link 
          href="/unit2/lesson4" 
          className="w-full md:w-auto bg-blue-600 text-white px-12 py-4 rounded-2xl font-black text-xl shadow-xl hover:bg-blue-800 hover:scale-105 transition-all text-center flex items-center justify-center gap-2"
        >
          <span>الدرس التالي  </span>
          <span className="text-2xl">⮕</span>
        </Link>
      </div>
    </div>
  );
}