import Link from 'next/link';

export default function Unit3Lesson3() {
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 text-right bg-white min-h-screen" dir="rtl">
      
      {/* مسار التنقل */}
      <nav className="mb-8 text-slate-500 flex items-center gap-2 text-sm">
        <Link href="/units" className="hover:text-purple-600 transition-colors">الوحدات</Link>
        <span>/</span>
        <Link href="/unit3" className="hover:text-purple-600 transition-colors">الوحدة الثالثة</Link>
        <span>/</span>
        <span className="text-slate-900 font-bold">الدرس الثالث</span>
      </nav>

      {/* عنوان الدرس الرئيسي */}
      <header className="mb-12">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 border-r-8 border-purple-600 pr-4 leading-tight">
          🧪 تطبيقات عملية في برنامج Microsoft Excel
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed font-medium">
          حان وقت الممارسة! سنقوم بتحويل كل ما تعلمناه إلى مهارات حقيقية من خلال الأنشطة العملية.
        </p>
      </header>

      <div className="space-y-12">
        
        {/* أولاً: أهمية التطبيقات العملية */}
        <section className="bg-purple-50/50 p-8 rounded-4xl border-2 border-purple-100 shadow-sm">
          <h2 className="text-2xl font-black text-purple-700 mb-6 flex items-center gap-2">
            <span>🧠</span> أولًا: أهمية التطبيقات العملية
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-purple-100">
              <span className="text-2xl block mb-2">📌</span>
              <p className="text-xs font-bold">تثبيت المعلومات</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-purple-100">
              <span className="text-2xl block mb-2">💻</span>
              <p className="text-xs font-bold">تنمية المهارات</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-purple-100">
              <span className="text-2xl block mb-2">🧠</span>
              <p className="text-xs font-bold">زيادة الاستيعاب</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-purple-100">
              <span className="text-2xl block mb-2">🌍</span>
              <p className="text-xs font-bold">ربطها بالحياة</p>
            </div>
          </div>
        </section>

        {/* الصورة رقم 5 */}
        <section className="my-10">
          <div className="w-full rounded-3xl overflow-hidden border-4 border-slate-100 shadow-2xl">
            <img 
              src="/photo/5.png" 
              alt="تطبيقات عملية في إكسيل" 
              className="w-full h-auto object-cover"
            />
          </div>
          <p className="text-center mt-4 text-slate-500 italic font-medium">التدريب العملي هو مفتاح الإتقان في إكسيل</p>
        </section>

        {/* ثانياً: أمثلة على تطبيقات عملية */}
        <section className="space-y-6">
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <span>📊</span> ثانياً: أمثلة على تطبيقات عملية
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white border-2 border-slate-100 rounded-3xl hover:border-purple-300 transition-all">
               <h4 className="font-bold text-purple-600 mb-2">1. إنشاء جدول بيانات بسيط</h4>
               <p className="text-sm text-slate-600">إدخال أسماء الطلاب ودرجاتهم لتنظيمها بشكل سليم.</p>
            </div>
            <div className="p-6 bg-white border-2 border-slate-100 rounded-3xl hover:border-purple-300 transition-all">
               <h4 className="font-bold text-purple-600 mb-2">2. ترتيب البيانات (Sort)</h4>
               <p className="text-sm text-slate-600">ترتيب الدرجات من الأكبر للأصغر أو العكس.</p>
            </div>
            <div className="p-6 bg-white border-2 border-slate-100 rounded-3xl hover:border-purple-300 transition-all">
               <h4 className="font-bold text-purple-600 mb-2">3. استخدام الدوال الحسابية</h4>
               <p className="text-sm text-slate-600">استخدام SUM للجمع و AVERAGE لحساب المتوسط.</p>
            </div>
            <div className="p-6 bg-white border-2 border-slate-100 rounded-3xl hover:border-purple-300 transition-all">
               <h4 className="font-bold text-purple-600 mb-2">4. استخدام الدوال الشرطية</h4>
               <p className="text-sm text-slate-600">تطبيق دالة IF لتحديد الناجح والراسب تلقائياً.</p>
            </div>
          </div>
        </section>

        {/* ثالثاً: خطوات التنفيذ */}
        <section className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-xl">
          <h2 className="text-2xl font-black mb-6">🖥️ ثالثًا: خطوات تنفيذ النشاط</h2>
          <ol className="list-decimal list-inside space-y-4 text-slate-300 font-medium">
            <li>فتح برنامج Microsoft Excel.</li>
            <li>إدخال البيانات المطلوبة داخل الجدول بدقة.</li>
            <li>استخدام الأدوات اللازمة (ترتيب – دوال – رسم بياني).</li>
            <li>حفظ الملف باسم النشاط لضمان عدم ضياع العمل.</li>
          </ol>
        </section>

        {/* رابعاً وخامساً: النشاط التطبيقي والملاحظات */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 bg-purple-100 rounded-3xl border-2 border-purple-200">
             <h3 className="text-xl font-black text-purple-800 mb-4 flex items-center gap-2">
                <span>💡</span> نشاط تطبيقي
             </h3>
             <p className="text-slate-700 text-sm leading-loose">
                قم بإنشاء جدول يحتوي على **5 طلاب** ودرجاتهم، ثم:
                <br /> • احسب المجموع والمتوسط.
                <br /> • رتب الدرجات تنازلياً.
                <br /> • أنشئ رسماً بيانياً جذاباً للنتائج.
             </p>
          </div>
          <div className="p-8 bg-slate-50 rounded-3xl border-2 border-slate-200">
             <h3 className="text-xl font-black text-slate-800 mb-4 flex items-center gap-2">
                <span>🎯</span> ملاحظات مهمة
             </h3>
             <ul className="text-sm text-slate-600 space-y-2">
                <li>• تأكد من صحة البيانات قبل البدء.</li>
                <li>• استخدم كل أداة في مكانها الصحيح.</li>
                <li>• العمل بهدوء والتركيز يقلل الأخطاء.</li>
             </ul>
          </div>
        </section>

        {/* نصيحة ختامية */}
        <div className="bg-linear-to-l from-purple-600 to-purple-800 text-white p-8 rounded-3xl text-center shadow-lg transform hover:scale-[1.02] transition-transform">
           <p className="text-2xl mb-2">✨ نصيحة</p>
           <p className="text-lg opacity-90">كلما زاد التدريب على Excel، أصبحت المهارة أفضل وأسهل في الاستخدام!</p>
        </div>
      </div>

      {/* أزرار التنقل */}
      <div className="mt-16 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <Link 
          href="/unit3/lesson2" 
          className="w-full md:w-auto px-10 py-4 rounded-2xl font-bold text-slate-500 border-2 border-slate-200 hover:bg-slate-50 transition-all text-center"
        >
          ← الدرس السابق: الرسوم البيانية
        </Link>

        <Link 
          href="/unit3/lesson4" 
          className="w-full md:w-auto bg-purple-600 text-white px-12 py-4 rounded-2xl font-black text-xl shadow-xl hover:bg-purple-800 transition-all text-center flex items-center justify-center gap-2"
        >
          <span>الدرس الرابع</span>
          <span className="text-2xl">⮕</span>
        </Link>
      </div>
    </div>
  );
}