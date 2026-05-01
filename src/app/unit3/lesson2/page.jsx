import Link from 'next/link';

export default function Unit3Lesson2() {
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 text-right bg-white min-h-screen" dir="rtl">
      
      {/* مسار التنقل */}
      <nav className="mb-8 text-slate-500 flex items-center gap-2 text-sm">
        <Link href="/units" className="hover:text-purple-600 transition-colors">الوحدات</Link>
        <span>/</span>
        <Link href="/unit3" className="hover:text-purple-600 transition-colors">الوحدة الثالثة</Link>
        <span>/</span>
        <span className="text-slate-900 font-bold">الدرس الثاني</span>
      </nav>

      {/* عنوان الدرس الرئيسي */}
      <header className="mb-12">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 border-r-8 border-purple-600 pr-4 leading-tight">
          📊 إنشاء الرسوم البيانية (Charts) في برنامج Excel
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed font-medium">
          حوّل أرقامك الجامدة إلى رسومات بصرية جذابة تسهل الفهم والتحليل السريع.
        </p>
      </header>

      <div className="space-y-12">
        
        {/* مقدمة الدرس ومفهوم الرسم البياني */}
        <section className="bg-purple-50/50 p-8 rounded-4xl border-2 border-purple-100">
          <h2 className="text-2xl font-black text-purple-700 mb-4 flex items-center gap-2">
            <span>🧠</span> أولًا: مفهوم الرسم البياني
          </h2>
          <p className="text-lg text-slate-700 leading-loose">
            الرسم البياني هو تمثيل مرئي للبيانات على شكل أعمدة أو خطوط أو دوائر، يساعد على مقارنة القيم وفهم النتائج بسرعة. تُعد الرسوم البيانية وسيلة مهمة لتبسيط البيانات الكبيرة وجعلها أكثر وضوحاً.
          </p>
        </section>

        {/* الصورة رقم 6 */}
        <section className="my-10">
          <div className="w-full rounded-3xl overflow-hidden border-4 border-slate-100 shadow-xl">
            <img 
              src="/photo/6.png" 
              alt="أنواع الرسوم البيانية في إكسيل" 
              className="w-full h-auto object-cover"
            />
          </div>
          <p className="text-center mt-4 text-slate-500 italic">تمثيل البيانات بأساليب بصرية متنوعة</p>
        </section>

        {/* ثانياً: أنواع الرسوم البيانية */}
        <section className="space-y-6">
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <span>📌</span> ثانياً: أنواع الرسوم البيانية
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white border-2 border-slate-100 rounded-2xl shadow-sm text-center">
               <div className="text-4xl mb-3">📊</div>
               <h4 className="font-bold text-purple-600 mb-2">الرسم العمودي</h4>
               <p className="text-sm text-slate-600">يُستخدم لمقارنة القيم بين عدة عناصر.</p>
            </div>
            <div className="p-6 bg-white border-2 border-slate-100 rounded-2xl shadow-sm text-center">
               <div className="text-4xl mb-3">📈</div>
               <h4 className="font-bold text-purple-600 mb-2">الرسم الخطي</h4>
               <p className="text-sm text-slate-600">يُستخدم لعرض التغير في البيانات عبر الزمن.</p>
            </div>
            <div className="p-6 bg-white border-2 border-slate-100 rounded-2xl shadow-sm text-center">
               <div className="text-4xl mb-3">🍕</div>
               <h4 className="font-bold text-purple-600 mb-2">الرسم الدائري</h4>
               <p className="text-sm text-slate-600">يُستخدم لعرض النسب المئوية لكل جزء.</p>
            </div>
          </div>
        </section>

        {/* ثالثاً: خطوات الإنشاء */}
        <section className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-xl">
          <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
            <span>🖥️</span> ثالثًا: خطوات إنشاء الرسم البياني
          </h2>
          <div className="space-y-4">
            {[
              "تحديد البيانات المراد تمثيلها داخل الجدول.",
              "الانتقال إلى تبويب Insert (إدراج) في الشريط العلوي.",
              "اختيار نوع الرسم البياني المناسب (أعمدة، خطوط، إلخ).",
              "الضغط على الشكل المطلوب ليظهر الرسم في ورقة العمل."
            ].map((step, idx) => (
              <div key={idx} className="flex items-center gap-4 bg-white/10 p-4 rounded-xl">
                <span className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center font-bold">{idx + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </section>

        {/* رابعاً: تعديل الرسم البياني */}
        <section>
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2">
            <span>🧠</span> رابعًا: تعديل الرسم البياني
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">تغيير اللون 🎨</div>
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">إضافة عنوان 📝</div>
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">تعديل الحجم 📏</div>
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">تغيير النوع 📊</div>
          </div>
        </section>

        {/* خامساً: الأهمية */}
        <section className="bg-purple-600 text-white p-10 rounded-[3rem] shadow-2xl">
          <h2 className="text-2xl font-black mb-8 text-center">🎯 أهمية الرسوم البيانية</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div><div className="text-3xl mb-2">📉</div><p className="text-sm">تبسيط البيانات</p></div>
            <div><div className="text-3xl mb-2">📊</div><p className="text-sm">مقارنة القيم</p></div>
            <div><div className="text-3xl mb-2">⚡</div><p className="text-sm">فهم سريع</p></div>
            <div><div className="text-3xl mb-2">🎨</div><p className="text-sm">عرض جذاب</p></div>
          </div>
        </section>

        {/* ملاحظة ختامية */}
        <div className="bg-purple-100 border-r-8 border-purple-600 p-6 rounded-xl">
           <p className="text-purple-900 font-bold mb-2">💡 ملاحظة مهمة:</p>
           <ul className="list-disc list-inside text-purple-800 text-sm space-y-1">
             <li>يجب تحديد البيانات دائماً قبل البدء بعملية الإدراج.</li>
             <li>يتم الوصول لكافة خيارات الرسوم من تبويب Insert.</li>
             <li>اختيار نوع الرسم الصحيح يسهل وصول المعلومة للمشاهد.</li>
           </ul>
        </div>
      </div>

      {/* أزرار التنقل */}
      <div className="mt-16 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <Link 
          href="/unit3/lesson1" 
          className="w-full md:w-auto px-10 py-4 rounded-2xl font-bold text-slate-500 border-2 border-slate-200 hover:bg-slate-50 transition-all text-center"
        >
          ← الدرس السابق: تنظيم البيانات
        </Link>

        <Link 
          href="/unit3/lesson3" 
          className="w-full md:w-auto bg-purple-600 text-white px-12 py-4 rounded-2xl font-black text-xl shadow-xl hover:bg-purple-800 transition-all text-center flex items-center justify-center gap-2"
        >
          <span>الدرس الثالث</span>
          <span className="text-2xl">⮕</span>
        </Link>
      </div>
    </div>
  );
}