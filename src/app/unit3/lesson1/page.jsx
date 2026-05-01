import Link from 'next/link';

export default function Unit3Lesson1() {
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 text-right bg-white min-h-screen" dir="rtl">
      
      {/* مسار التنقل */}
      <nav className="mb-8 text-slate-500 flex items-center gap-2 text-sm">
        <Link href="/units" className="hover:text-purple-600 transition-colors">الوحدات</Link>
        <span>/</span>
        <Link href="/unit3" className="hover:text-purple-600 transition-colors">الوحدة الثالثة</Link>
        <span>/</span>
        <span className="text-slate-900 font-bold">الدرس الأول</span>
      </nav>

      {/* عنوان الدرس الرئيسي */}
      <header className="mb-12">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 border-r-8 border-purple-600 pr-4 leading-tight">
          📊 تنظيم وترتيب البيانات في برنامج Microsoft Excel
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          يُعد تنظيم البيانات من أهم المهارات التي تجعل معلوماتك أكثر وضوحاً وسهولة في التحليل والوصول إليها بسرعة ودقة.
        </p>
      </header>

      <div className="space-y-12">
        
        {/* أولاً: مفهوم تنظيم البيانات */}
        <section className="bg-purple-50/50 p-8 rounded-4xl border-2 border-purple-100 shadow-sm">
          <h2 className="text-2xl font-black text-purple-700 mb-4 flex items-center gap-2">
            <span>🧠</span> أولًا: مفهوم تنظيم البيانات
          </h2>
          <p className="text-lg text-slate-700 leading-loose">
            يقصد بتنظيم البيانات ترتيب المعلومات داخل الجداول بشكل منسق، بحيث تكون مرتبة في صفوف وأعمدة، مما يساعد على قراءتها بسرعة وسهولة.
          </p>
        </section>

        {/* الصورة رقم 7 */}
        <section className="my-10">
          <div className="w-full rounded-3xl overflow-hidden border-4 border-slate-100 shadow-2xl">
            <img 
              src="/photo/7.png" 
              alt="واجهة تنظيم البيانات في إكسيل" 
              className="w-full h-auto object-cover"
            />
          </div>
          <p className="text-center mt-4 text-slate-500 italic font-medium">مثال توضيحي لتنظيم وترتيب البيانات داخل الجدول</p>
        </section>

        {/* ثانياً: إدخال البيانات بشكل منظم */}
        <section className="space-y-6">
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <span>📋</span> ثانيًا: إدخال البيانات بشكل منظم
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white border-2 border-slate-100 rounded-2xl hover:border-purple-300 transition-all shadow-sm">
               <h4 className="font-bold text-purple-600 mb-2">1. عمود مستقل</h4>
               <p className="text-sm text-slate-600">كتابة كل نوع بيانات في عمود مستقل تماماً.</p>
            </div>
            <div className="p-6 bg-white border-2 border-slate-100 rounded-2xl hover:border-purple-300 transition-all shadow-sm">
               <h4 className="font-bold text-purple-600 mb-2">2. صف لكل سجل</h4>
               <p className="text-sm text-slate-600">استخدام صف كامل لكل عنصر أو سجل بيانات.</p>
            </div>
            <div className="p-6 bg-white border-2 border-slate-100 rounded-2xl hover:border-purple-300 transition-all shadow-sm">
               <h4 className="font-bold text-purple-600 mb-2">3. تجنب الخلط</h4>
               <p className="text-sm text-slate-600">تجنب خلط أنواع مختلفة من البيانات داخل الخلية الواحدة.</p>
            </div>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border-r-4 border-slate-400 text-slate-700 text-sm">
             <strong>📌 مثال للتطبيق الصحيح:</strong> تخصيص عمود للاسم، وعمود للسن، وعمود للدرجة.
          </div>
        </section>

        {/* ثالثاً ورابعاً: الترتيب والتصفية */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 bg-slate-900 text-white rounded-[2.5rem] shadow-xl">
             <h3 className="text-xl font-black mb-4 flex items-center gap-2">
                <span>🔢</span> ثالثًا: ترتيب البيانات (Sort)
             </h3>
             <p className="text-slate-300 text-sm mb-4">تُستخدم لترتيب الجدول بناءً على معايير محددة:</p>
             <ul className="space-y-3">
                <li className="flex items-center gap-2"><span className="text-purple-400 font-bold">✔️</span> تصاعدي (من A إلى Z أو الأصغر للأكبر)</li>
                <li className="flex items-center gap-2"><span className="text-purple-400 font-bold">✔️</span> تنازلي (من Z إلى A أو الأكبر للأصغر)</li>
             </ul>
          </div>

          <div className="p-8 bg-purple-600 text-white rounded-[2.5rem] shadow-xl">
             <h3 className="text-xl font-black mb-4 flex items-center gap-2">
                <span>🔎</span> رابعًا: تصفية البيانات (Filter)
             </h3>
             <p className="text-purple-50 leading-relaxed">
                تُستخدم لعرض بيانات معينة وإخفاء الباقي مؤقتًا.
                <br /><br />
                <strong>📌 مثال:</strong> عرض الطلاب الناجحين فقط أو الحاصلين على درجة معينة.
             </p>
          </div>
        </section>

        {/* خامساً: تنسيق الجداول */}
        <section>
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2">
            <span>🎨</span> خامسًا: تنسيق الجداول
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["تغيير لون الخلايا", "إضافة حدود للجدول", "تكبير العناوين", "تمييز البيانات المهمة"].map((item, idx) => (
              <div key={idx} className="p-4 bg-white border border-slate-200 rounded-xl text-center text-sm font-medium hover:bg-purple-50 hover:border-purple-200 transition-all">
                {item}
              </div>
            ))}
          </div>
        </section>

        {/* سادساً: أهمية تنظيم البيانات */}
        <section className="bg-slate-50 p-8 rounded-[2.5rem] border-2 border-slate-100">
          <h2 className="text-2xl font-black text-slate-900 mb-8 text-center">📌 سادسًا: أهمية تنظيم البيانات</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm">
               <span className="text-3xl">📖</span> <p className="font-bold">سهولة قراءة المعلومات</p>
            </div>
            <div className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm">
               <span className="text-3xl">🔍</span> <p className="font-bold">سرعة الوصول للبيانات</p>
            </div>
            <div className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm">
               <span className="text-3xl">📊</span> <p className="font-bold">تحليل البيانات بدقة</p>
            </div>
            <div className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm">
               <span className="text-3xl">⏱️</span> <p className="font-bold">توفير الوقت والجهد</p>
            </div>
          </div>
        </section>

        {/* ملاحظة ختامية */}
        <footer className="bg-purple-900 text-white p-8 rounded-3xl text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10 space-y-2">
             <p className="text-xl font-bold">💡 ملاحظة مهمة</p>
             <p className="opacity-90">يجب إدخال البيانات بطريقة صحيحة ومنظمة، فكلما كان الجدول منظماً كانت النتائج أدق!</p>
          </div>
        </footer>
      </div>

      {/* أزرار التنقل */}
      <div className="mt-16 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <Link 
          href="/units" 
          className="w-full md:w-auto px-10 py-4 rounded-2xl font-bold text-slate-500 border-2 border-slate-200 hover:bg-slate-50 transition-all text-center"
        >
          العودة للوحدات
        </Link>

        <Link 
          href="/unit3/lesson2" 
          className="w-full md:w-auto bg-purple-600 text-white px-12 py-4 rounded-2xl font-black text-xl shadow-xl hover:bg-purple-800 transition-all text-center flex items-center justify-center gap-2"
        >
          <span>الدرس الثاني</span>
          <span className="text-2xl font-light">⮕</span>
        </Link>
      </div>
    </div>
  );
}