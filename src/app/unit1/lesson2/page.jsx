import Link from 'next/link';

export default function LessonTwo() {
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 text-right bg-white min-h-screen" dir="rtl">
      
      {/* مسار التنقل (Breadcrumbs) */}
      <nav className="mb-8 text-slate-500 flex items-center gap-2 text-sm">
        <Link href="/units" className="hover:text-excel-green transition-colors">الوحدات</Link>
        <span>/</span>
        <Link href="/unit1" className="hover:text-excel-green transition-colors">الوحدة الأولى</Link>
        <span>/</span>
        <span className="text-slate-900 font-bold">الدرس الثاني</span>
      </nav>

      {/* عنوان الدرس */}
      <header className="mb-12">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 border-r-8 border-excel-green pr-4 leading-tight">
          إدخال البيانات والتعامل مع الخلايا في برنامج Microsoft Excel
        </h1>
        <p className="text-xl text-slate-600 leading-relaxed font-medium">
          تعلم كيفية بناء جدولك الأول وإدارة معلوماتك بذكاء.
        </p>
      </header>

      <div className="space-y-12">
        
        {/* مقدمة عن الخلايا */}
        <section className="prose prose-lg max-w-none">
          <div className="p-8 rounded-4xl border-2 border-slate-100 bg-white shadow-sm">
            <p className="text-lg text-slate-700 leading-loose mb-4">
              يُعد إدخال البيانات والتعامل مع الخلايا من المهارات الأساسية عند استخدام برنامج Excel، حيث يتم من خلال هذه المهارات كتابة المعلومات وتنظيمها داخل ورقة العمل بطريقة سهلة وواضحة.
            </p>
            <p className="text-lg text-slate-700 leading-loose font-bold">
              تُعرف "الخلية" بأنها أصغر وحدة في ورقة العمل، وهي المكان الذي يتم فيه إدخال البيانات. وتقع الخلية عند تقاطع صف مع عمود، ولكل خلية اسم يميزها مثل (A1) أو (B2).
            </p>
          </div>
        </section>

        {/* الصورة التوضيحية (نفس الصورة السابقة) */}
        <section>
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <span className="w-10 h-10 bg-excel-green/10 text-excel-green rounded-xl flex items-center justify-center text-xl">📸</span>
            تطبيق عملي على الواجهة
          </h2>
          <div className="w-full rounded-3xl overflow-hidden border-4 border-slate-100 shadow-xl">
            <img 
              src="/photo/1.png" 
              alt="إدخال البيانات في إكسيل" 
              className="w-full h-auto object-cover"
            />
          </div>
        </section>

        {/* خطوات إدخال البيانات */}
        <section className="bg-slate-50 p-8 rounded-[2.5rem] border-2 border-slate-100">
          <h2 className="text-2xl font-black text-slate-900 mb-6">كيفية إدخال البيانات:</h2>
          <p className="text-lg text-slate-700 mb-6">
            عند الرغبة في إدخال البيانات داخل خلية، يقوم المستخدم أولًا بتحديد الخلية من خلال النقر عليها باستخدام الفأرة، فتظهر حدود مميزة حولها، مما يدل على أنها <span className="text-excel-green font-bold">الخلية النشطة</span>. بعد ذلك يمكن كتابة البيانات مباشرة باستخدام لوحة المفاتيح.
          </p>
          
          <h3 className="text-xl font-bold text-slate-800 mb-4 underline decoration-excel-green underline-offset-8">أنواع البيانات التي يمكن إدخالها:</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <li className="flex items-center gap-2 p-4 bg-white rounded-xl border border-slate-200">
              <span className="text-excel-green">✔</span> البيانات النصية: الأسماء والكلمات.
            </li>
            <li className="flex items-center gap-2 p-4 bg-white rounded-xl border border-slate-200">
              <span className="text-excel-green">✔</span> البيانات الرقمية: الأرقام والقيم الحسابية.
            </li>
            <li className="flex items-center gap-2 p-4 bg-white rounded-xl border border-slate-200">
              <span className="text-excel-green">✔</span> التواريخ: مثل 1/1/2025.
            </li>
            <li className="flex items-center gap-2 p-4 bg-white rounded-xl border border-slate-200">
              <span className="text-excel-green">✔</span> المعادلات البسيطة: مثل عمليات الجمع.
            </li>
          </ul>
        </section>

        {/* مهارات التعامل مع الخلايا */}
        <section>
          <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
            <span className="w-10 h-10 bg-excel-green/10 text-excel-green rounded-xl flex items-center justify-center text-xl">💡</span>
            مهارات التعديل والتنقل
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border-2 border-slate-100 hover:border-excel-green transition-all shadow-sm">
              <h3 className="text-xl font-bold text-excel-green mb-3">تثبيت وتعديل البيانات</h3>
              <p className="text-slate-600">يمكن تثبيت البيانات بالضغط على مفتاح <strong>(Enter)</strong>. وللتعديل، حدد الخلية واكتب من جديد أو استخدم شريط الصيغة.</p>
            </div>

            <div className="p-6 rounded-2xl border-2 border-slate-100 hover:border-excel-green transition-all shadow-sm">
              <h3 className="text-xl font-bold text-excel-green mb-3">حذف ونسخ البيانات</h3>
              <p className="text-slate-600">استخدم مفتاح <strong>(Delete)</strong> لحذف المحتوى، واستخدم أوامر النسخ واللصق لتكرار البيانات وتوفير الجهد.</p>
            </div>

            <div className="md:col-span-2 p-6 rounded-2xl border-2 border-slate-100 hover:border-excel-green transition-all shadow-sm bg-white">
              <h3 className="text-xl font-bold text-excel-green mb-3">التنقل بين الخلايا</h3>
              <p className="text-slate-600">يمكنك استخدام الفأرة أو مفاتيح الأسهم في لوحة المفاتيح للتحرك بين الخلايا بسهولة وسرعة.</p>
            </div>
          </div>
        </section>

        {/* خاتمة الدرس */}
        <footer className="bg-slate-900 text-white p-8 rounded-3xl text-center shadow-xl">
          <p className="text-lg leading-relaxed">
            يساعد إتقان إدخال البيانات والتعامل مع الخلايا على استخدام برنامج Excel بكفاءة، ويُعد أساسًا مهمًا لتنظيم المعلومات وإجراء العمليات المختلفة.
          </p>
        </footer>
      </div>

      {/* أزرار التنقل السفلية */}
      <div className="mt-16 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <Link 
          href="/unit1/lesson1" 
          className="w-full md:w-auto px-10 py-4 rounded-2xl font-bold text-slate-600 border-2 border-slate-200 hover:bg-slate-50 transition-all text-center"
        >
          ← الدرس السابق: واجهة البرنامج
        </Link>

        <Link 
          href="/unit1/lesson3" 
          className="w-full md:w-auto bg-excel-green text-white px-12 py-4 rounded-2xl font-black text-xl shadow-xl hover:bg-excel-dark hover:scale-105 transition-all text-center"
        >
          الدرس التالي: حفظ الملف
        </Link>
      </div>
    </div>
  );
}