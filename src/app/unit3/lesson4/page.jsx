import Link from 'next/link';

export default function Unit3Lesson4() {
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 text-right bg-white min-h-screen" dir="rtl">
      
      {/* مسار التنقل */}
      <nav className="mb-8 text-slate-500 flex items-center gap-2 text-sm">
        <Link href="/units" className="hover:text-purple-600 transition-colors">الوحدات</Link>
        <span>/</span>
        <Link href="/unit3" className="hover:text-purple-600 transition-colors">الوحدة الثالثة</Link>
        <span>/</span>
        <span className="text-slate-900 font-bold">الدرس الرابع</span>
      </nav>

      {/* عنوان الدرس الرئيسي */}
      <header className="mb-12">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 border-r-8 border-purple-600 pr-4 leading-tight">
          💼 العمل والربح باستخدام برنامج Excel
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed font-medium">
          إكسيل ليس مجرد برنامج للجداول، بل هو أداة قوية لبناء مستقبلك المهني وزيادة دخلك.
        </p>
      </header>

      <div className="space-y-12">
        
        {/* أولاً: مفهوم العمل باستخدام Excel */}
        <section className="bg-purple-50/50 p-8 rounded-4xl border-2 border-purple-100 shadow-sm">
          <h2 className="text-2xl font-black text-purple-700 mb-4 flex items-center gap-2">
            <span>🧠</span> أولًا: مفهوم العمل باستخدام Excel
          </h2>
          <p className="text-lg text-slate-700 leading-loose mb-4">
            استخدام البرنامج في أداء مهام حقيقية تساعد أصحاب الأعمال أو تساعدك في مشروعك الخاص، مثل:
          </p>
          <div className="flex flex-wrap gap-3">
             <span className="bg-white px-4 py-2 rounded-full border border-purple-200 text-sm font-bold text-purple-700 shadow-sm">تنظيم البيانات</span>
             <span className="bg-white px-4 py-2 rounded-full border border-purple-200 text-sm font-bold text-purple-700 shadow-sm">حساب الأرباح والخسائر</span>
             <span className="bg-white px-4 py-2 rounded-full border border-purple-200 text-sm font-bold text-purple-700 shadow-sm">إعداد جداول العمل</span>
          </div>
        </section>

        {/* الصورة رقم 8 */}
        <section className="my-10">
          <div className="w-full rounded-3xl overflow-hidden border-4 border-slate-100 shadow-2xl">
            <img 
              src="/photo/8.png" 
              alt="استخدام إكسيل في سوق العمل" 
              className="w-full h-auto object-cover"
            />
          </div>
          <p className="text-center mt-4 text-slate-500 italic font-medium">إتقان إكسيل يفتح لك أبواب الفرص الوظيفية</p>
        </section>

        {/* ثانياً: كيف يساعد Excel في الربح؟ */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 bg-purple-600 text-white rounded-[2.5rem] shadow-xl flex flex-col justify-center">
             <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                <span>💰</span> ثانياً: كيف يساعد Excel في الربح؟
             </h3>
             <ul className="space-y-4 opacity-90">
                <li className="flex items-start gap-2">✔ حساب الإيرادات والمصروفات بدقة.</li>
                <li className="flex items-start gap-2">✔ تنظيم العمل داخل المشروعات الصغيرة.</li>
                <li className="flex items-start gap-2">✔ توفير الوقت وتقليل الأخطاء الحسابية.</li>
             </ul>
          </div>

          <div className="p-8 bg-slate-900 text-white rounded-[2.5rem] shadow-xl">
             <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                <span>📈</span> ثالثاً: مهارات أساسية للعمل
             </h3>
             <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-white/10 rounded-xl">إدخال البيانات</div>
                <div className="text-center p-3 bg-white/10 rounded-xl">استخدام الدوال</div>
                <div className="text-center p-3 bg-white/10 rounded-xl">إنشاء الجداول</div>
                <div className="text-center p-3 bg-white/10 rounded-xl">الرسوم البيانية</div>
             </div>
          </div>
        </section>

        {/* رابعاً: أمثلة عملية */}
        <section className="space-y-6">
          <h2 className="text-2xl font-black text-slate-900">📊 أمثلة على استخدام Excel في العمل:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white border-2 border-slate-100 rounded-3xl hover:border-purple-400 transition-all">
               <h4 className="font-bold text-purple-600 mb-2">🛒 إدارة متجر بسيط</h4>
               <p className="text-sm text-slate-600">تسجيل المنتجات، الأسعار، وحساب إجمالي المبيعات اليومية.</p>
            </div>
            <div className="p-6 bg-white border-2 border-slate-100 rounded-3xl hover:border-purple-400 transition-all">
               <h4 className="font-bold text-purple-600 mb-2">💸 حساب الأرباح</h4>
               <p className="text-sm text-slate-600">معادلة الربح البسيطة: (الإيرادات - المصروفات) لمعرفة صافي ربحك.</p>
            </div>
            <div className="p-6 bg-white border-2 border-slate-100 rounded-3xl hover:border-purple-400 transition-all">
               <h4 className="font-bold text-purple-600 mb-2">⏰ تنظيم المواعيد</h4>
               <p className="text-sm text-slate-600">متابعة المهام اليومية وجداول الموظفين أو العملاء.</p>
            </div>
            <div className="p-6 bg-white border-2 border-slate-100 rounded-3xl hover:border-purple-400 transition-all">
               <h4 className="font-bold text-purple-600 mb-2">💻 العمل الحر (Freelancing)</h4>
               <p className="text-sm text-slate-600">تقديم خدمات تنظيم البيانات وإعداد التقارير للعملاء عبر الإنترنت.</p>
            </div>
          </div>
        </section>

        {/* أهمية إكسيل في سوق العمل */}
        <section className="bg-slate-50 p-10 rounded-[3rem] border-2 border-dashed border-slate-200">
           <h2 className="text-2xl font-black text-center mb-8">🎯 أهمية Excel في سوق العمل</h2>
           <div className="flex flex-col md:flex-row justify-center gap-8">
              <div className="text-center">
                 <div className="text-4xl mb-2">📈</div>
                 <p className="font-bold text-slate-800">زيادة فرص العمل</p>
              </div>
              <div className="text-center">
                 <div className="text-4xl mb-2">💼</div>
                 <p className="font-bold text-slate-800">تحسين الأداء الوظيفي</p>
              </div>
              <div className="text-center">
                 <div className="text-4xl mb-2">📊</div>
                 <p className="font-bold text-slate-800">تنظيم احترافي للأعمال</p>
              </div>
           </div>
        </section>

        {/* نشاط تطبيقي */}
        <section className="p-8 bg-linear-to-br from-purple-700 to-indigo-900 text-white rounded-3xl shadow-2xl">
           <h3 className="text-2xl font-black mb-4 flex items-center gap-2">✨ نشاط تطبيقي</h3>
           <p className="mb-6 opacity-90">قم بإنشاء جدول لإدارة متجر صغير يحتوي على:</p>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white/10 p-3 rounded-lg border border-white/20">اسم المنتج</div>
              <div className="bg-white/10 p-3 rounded-lg border border-white/20">سعر البيع</div>
              <div className="bg-white/10 p-3 rounded-lg border border-white/20">عدد القطع</div>
           </div>
           <p className="font-bold text-yellow-300">المطلوب: احسب إجمالي المبيعات، ثم استخرج صافي الربح بعد خصم التكاليف.</p>
        </section>

        {/* ملاحظة ختامية */}
        <div className="text-center py-6">
           <p className="text-purple-600 font-black text-xl italic">"المهارات البسيطة في إكسيل اليوم، قد تصبح مصدر دخلك الأساسي غداً."</p>
        </div>
      </div>

      {/* أزرار التنقل */}
      <div className="mt-16 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <Link 
          href="/unit3/lesson3" 
          className="w-full md:w-auto px-10 py-4 rounded-2xl font-bold text-slate-500 border-2 border-slate-200 hover:bg-slate-50 transition-all text-center"
        >
          ← الدرس السابق: تطبيقات عملية
        </Link>

        <Link 
          href="/unit3/exame" 
          className="w-full md:w-auto bg-purple-600 text-white px-12 py-4 rounded-2xl font-black text-xl shadow-xl hover:bg-purple-800 transition-all text-center flex items-center justify-center gap-2"
        >
          <span>اختبار الوحدة الثالثة</span>
          <span className="text-2xl">📝</span>
        </Link>
      </div>
    </div>
  );
}