import Link from 'next/link';

export default function LessonFour() {
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 text-right bg-white min-h-screen" dir="rtl">
      
      {/* مسار التنقل (Breadcrumbs) */}
      <nav className="mb-8 text-slate-500 flex items-center gap-2 text-sm">
        <Link href="/units" className="hover:text-excel-green transition-colors">الوحدات</Link>
        <span>/</span>
        <Link href="/unit1" className="hover:text-excel-green transition-colors">الوحدة الأولى</Link>
        <span>/</span>
        <span className="text-slate-900 font-bold">الدرس الرابع</span>
      </nav>

      {/* عنوان الدرس الرئيسي */}
      <header className="mb-12">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 border-r-8 border-excel-green pr-4 leading-tight">
          إجراء العمليات الحسابية البسيطة في برنامج Microsoft Excel
        </h1>
      </header>

      <div className="space-y-12">
        
        {/* مقدمة عن الصيغ وعلامة اليساوي */}
        <section className="prose prose-lg max-w-none">
          <div className="p-8 rounded-4xl border-2 border-slate-100 bg-white shadow-sm">
            <p className="text-lg text-slate-700 leading-loose mb-4">
              يُستخدم برنامج Excel في إجراء العمليات الحسابية بسهولة وسرعة، مما يساعد على توفير الوقت والجهد عند التعامل مع الأرقام. وتعتمد هذه العمليات على استخدام <strong>"الصيغ" (Formulas)</strong>.
            </p>
            <div className="bg-blue-50 p-6 rounded-2xl border-r-4 border-blue-500">
              <p className="text-slate-800 font-bold text-xl mb-1">💡 قاعدة هامة جداً:</p>
              <p className="text-slate-700">
                تبدأ جميع الصيغ بعلامة <strong>(=)</strong>، وهي علامة تخبر البرنامج بأنك تريد إجراء عملية حسابية ولست تكتب نصاً عادياً.
              </p>
            </div>
          </div>
        </section>

        {/* العمليات الحسابية الأربعة الأساسية */}
        <section>
          <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-2">
            <span>➕</span> العمليات الحسابية البسيطة:
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 border border-slate-200 rounded-2xl hover:border-excel-green transition-all shadow-sm">
              <h3 className="font-bold text-excel-green mb-2 text-xl">الجمع (+)</h3>
              <p className="text-slate-600 mb-2">لجمع رقمين أو أكثر.</p>
              <code className="bg-slate-100 p-2 block rounded font-black text-center text-slate-900 leading-none">
                =A1+B1
              </code>
            </div>

            <div className="p-5 border border-slate-200 rounded-2xl hover:border-excel-green transition-all shadow-sm">
              <h3 className="font-bold text-excel-green mb-2 text-xl">الطرح (-)</h3>
              <p className="text-slate-600 mb-2">لإيجاد الفرق بين رقمين.</p>
              <code className="bg-slate-100 p-2 block rounded font-black text-center text-slate-900 leading-none">
                =A1-B1
              </code>
            </div>

            <div className="p-5 border border-slate-200 rounded-2xl hover:border-excel-green transition-all shadow-sm">
              <h3 className="font-bold text-excel-green mb-2 text-xl">الضرب (*)</h3>
              <p className="text-slate-600 mb-2">لإيجاد حاصل ضرب رقمين.</p>
              <code className="bg-slate-100 p-2 block rounded font-black text-center text-slate-900 leading-none">
                =A1*B1
              </code>
            </div>

            <div className="p-5 border border-slate-200 rounded-2xl hover:border-excel-green transition-all shadow-sm">
              <h3 className="font-bold text-excel-green mb-2 text-xl">القسمة (/)</h3>
              <p className="text-slate-600 mb-2">لتقسيم رقم على آخر.</p>
              <code className="bg-slate-100 p-2 block rounded font-black text-center text-slate-900 leading-none">
                =A1/B1
              </code>
            </div>
          </div>

          {/* الصورة رقم 3 بعد شرح العمليات الأساسية */}
          <div className="w-full mt-10 rounded-3xl overflow-hidden border-4 border-slate-100 shadow-xl">
            <img src="/photo/3.png" alt="العمليات الحسابية في إكسيل" className="w-full h-auto object-cover" />
          </div>
        </section>

        {/* قسم الدوال الحسابية الجاهزة */}
        <section>
          <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-2">
            <span>🧮</span> الدوال المستخدمة (Functions):
          </h2>

          {/* دالة SUM */}
          <div className="p-8 rounded-[2.5rem] border-2 border-excel-green/20 bg-excel-green/5 mb-8">
            <h3 className="text-xl font-black text-excel-green mb-3">دالة الجمع (SUM)</h3>
            <p className="text-slate-700 mb-4 text-lg">تُستخدم لجمع مجموعة من الأرقام أو نطاق من الخلايا مرة واحدة.</p>
            <div className="bg-white p-4 rounded-xl border border-excel-green/30 text-center mb-6">
               <code className="text-xl font-black text-slate-900 leading-none">=SUM(A1:A5)</code>
               <p className="text-slate-500 text-sm mt-2">📌 تقوم بجمع القيم من الخلية A1 حتى A5.</p>
            </div>

            {/* الصورة رقم 4 بعد دالة SUM مباشرة */}
            <div className="w-full rounded-2xl overflow-hidden border-2 border-slate-100 shadow-md">
               <img src="/photo/4.png" alt="تطبيق دالة SUM" className="w-full h-auto object-cover" />
            </div>
          </div>

          {/* باقي الدوال */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 border border-slate-200 rounded-2xl shadow-sm bg-white">
              <h3 className="font-bold text-excel-green mb-2">دالة المتوسط (AVERAGE)</h3>
              <p className="text-slate-600 text-sm mb-3">لإيجاد متوسط مجموعة أرقام.</p>
              <code className="bg-slate-50 p-2 block rounded font-bold text-center">=AVERAGE(A1:A5)</code>
            </div>

            <div className="p-6 border border-slate-200 rounded-2xl shadow-sm bg-white">
              <h3 className="font-bold text-excel-green mb-2">أكبر قيمة (MAX) وأصغر قيمة (MIN)</h3>
              <p className="text-slate-600 text-sm mb-3">لمعرفة أعلى أو أدنى رقم في البيانات.</p>
              <code className="bg-slate-50 p-2 block rounded font-bold text-center">=MAX(A1:A5) | =MIN(A1:A5)</code>
            </div>

            <div className="p-6 border border-slate-200 rounded-2xl shadow-sm bg-white md:col-span-2">
              <h3 className="font-bold text-excel-green mb-2">دالة العد (COUNT)</h3>
              <p className="text-slate-600 text-sm mb-3">لعدّ الخلايا التي تحتوي على أرقام فقط.</p>
              <code className="bg-slate-50 p-2 block rounded font-bold text-center">=COUNT(A1:A5)</code>
            </div>
          </div>
        </section>

        {/* الخطوة النهائية */}
        <footer className="bg-slate-900 text-white p-8 rounded-3xl text-center shadow-xl">
          <p className="text-lg leading-relaxed">
            بعد كتابة الصيغة، اضغط دائماً على مفتاح <strong>(Enter)</strong> لتظهر النتيجة فوراً.
          </p>
        </footer>
      </div>

      {/* أزرار التنقل - تم إصلاح الرابط هنا ليوجه إلى exame */}
      <div className="mt-16 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <Link 
          href="/unit1/lesson3" 
          className="w-full md:w-auto px-10 py-4 rounded-2xl font-bold text-slate-600 border-2 border-slate-200 hover:bg-slate-50 transition-all text-center"
        >
          ← الدرس السابق: تنسيق البيانات
        </Link>

        {/* الرابط المعدل بناءً على اسم مجلدك */}
        <Link 
          href="/unit1/exame" 
          className="w-full md:w-auto bg-excel-green text-white px-12 py-4 rounded-2xl font-black text-xl shadow-xl hover:bg-excel-dark hover:scale-105 transition-all text-center flex items-center justify-center gap-2"
        >
          <span>اختبار الوحدة الأولى</span>
          <span className="text-2xl">📝</span>
        </Link>
      </div>
    </div>
  );
}