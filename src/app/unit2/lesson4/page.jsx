import Link from 'next/link';

export default function Unit2Lesson4() {
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 text-right bg-white min-h-screen" dir="rtl">
      
      {/* مسار التنقل */}
      <nav className="mb-8 text-slate-500 flex items-center gap-2 text-sm">
        <Link href="/units" className="hover:text-blue-600 transition-colors">الوحدات</Link>
        <span>/</span>
        <Link href="/unit2" className="hover:text-blue-600 transition-colors">الوحدة الثانية</Link>
        <span>/</span>
        <span className="text-slate-900 font-bold">الدرس الرابع</span>
      </nav>

      {/* عنوان الدرس */}
      <header className="mb-12">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 border-r-8 border-blue-600 pr-4 leading-tight">
          📅 دوال التاريخ والوقت في برنامج Microsoft Excel
        </h1>
        <p className="text-xl text-slate-600 leading-relaxed font-medium">
          تحكم في الزمن ونظم بياناتك الزمنية باحترافية وسهولة.
        </p>
      </header>

      <div className="space-y-12">
        
        {/* مقدمة الدرس */}
        <section className="prose prose-lg max-w-none">
          <div className="p-8 rounded-4xl border-2 border-slate-100 bg-white shadow-sm">
            <p className="text-lg text-slate-700 leading-loose">
              تُستخدم **دوال التاريخ والوقت** للتعامل مع التواريخ والأوقات، مثل معرفة تاريخ اليوم، أو حساب الفرق بين تاريخين، أو استخراج أجزاء محددة من الوقت. وتُعد هذه الدوال أساسية في تنظيم الجداول الزمنية.
            </p>
          </div>
        </section>

        {/* مصدر الدوال */}
        <section className="bg-blue-50/50 p-8 rounded-[2.5rem] border-2 border-blue-100">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2">
            <span className="text-blue-600 text-3xl">🧠</span> من أين نحصل على دوال التاريخ والوقت؟
          </h2>
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-1 space-y-4">
               <p className="text-lg">يمكن الوصول إليها من خلال:</p>
               <ul className="list-none space-y-2">
                 <li className="bg-white p-3 rounded-xl border border-blue-200 shadow-sm">📌 تبويب <strong>Formulas</strong> (الصيغ)</li>
                 <li className="bg-white p-3 rounded-xl border border-blue-200 shadow-sm">📌 مجموعة <strong>Date & Time</strong> 📅</li>
               </ul>
            </div>
            <div className="w-full md:w-1/2 rounded-2xl overflow-hidden border-2 border-white shadow-lg">
               <img src="/photo/44.png" alt="دوال التاريخ والوقت" className="w-full h-auto" />
            </div>
          </div>
        </section>

        {/* أولاً: دوال التاريخ */}
        <section>
          <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-2">
            <span className="bg-blue-600 text-white p-2 rounded-lg text-sm">1</span>
            دوال التاريخ (Date Functions)
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white border-2 border-slate-100 rounded-3xl hover:border-blue-400 transition-all">
              <h3 className="font-bold text-blue-600 mb-2">TODAY & NOW</h3>
              <p className="text-sm text-slate-600 mb-3">لإظهار التاريخ الحالي أو الوقت والتاريخ معاً.</p>
              <code className="block bg-slate-50 p-2 rounded text-center font-black mb-2" dir="ltr">=TODAY() | =NOW()</code>
            </div>

            <div className="p-6 bg-white border-2 border-slate-100 rounded-3xl hover:border-blue-400 transition-all">
              <h3 className="font-bold text-blue-600 mb-2">DATE</h3>
              <p className="text-sm text-slate-600 mb-3">تكوين تاريخ من (سنة، شهر، يوم).</p>
              <code className="block bg-slate-50 p-2 rounded text-center font-black" dir="ltr">=DATE(2026, 4, 27)</code>
            </div>

            <div className="p-6 bg-white border-2 border-slate-100 rounded-3xl md:col-span-2">
              <h3 className="font-bold text-blue-600 mb-4 text-center">دوال الاستخراج (Extracting)</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                 <div className="bg-slate-50 p-3 rounded-xl">
                    <span className="block font-bold">YEAR</span>
                    <code className="text-xs font-black">=YEAR(A1)</code>
                 </div>
                 <div className="bg-slate-50 p-3 rounded-xl">
                    <span className="block font-bold">MONTH</span>
                    <code className="text-xs font-black">=MONTH(A1)</code>
                 </div>
                 <div className="bg-slate-50 p-3 rounded-xl">
                    <span className="block font-bold">DAY</span>
                    <code className="text-xs font-black">=DAY(A1)</code>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* ثانياً: دوال الوقت */}
        <section>
          <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-2">
            <span className="bg-blue-600 text-white p-2 rounded-lg text-sm">2</span>
            دوال الوقت (Time Functions)
          </h2>
          
          <div className="p-8 bg-slate-50 rounded-[2.5rem] border-2 border-slate-100">
            <div className="mb-6">
              <h3 className="font-bold text-blue-600 mb-2">دالة TIME</h3>
              <p className="text-slate-700">تُستخدم لتكوين وقت محدد: <code>=TIME(الساعة, الدقيقة, الثانية)</code></p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-2xl shadow-sm text-center">
                <span className="block text-blue-600 font-bold mb-1">الساعة</span>
                <code>=HOUR(A1)</code>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm text-center">
                <span className="block text-blue-600 font-bold mb-1">الدقيقة</span>
                <code>=MINUTE(A1)</code>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm text-center">
                <span className="block text-blue-600 font-bold mb-1">الثانية</span>
                <code>=SECOND(A1)</code>
              </div>
            </div>
          </div>
        </section>

        {/* أهمية الدوال */}
        <section className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl font-black mb-8 text-center">🎯 لماذا نستخدم دوال التاريخ والوقت؟</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl">
                 <span className="text-2xl">📅</span>
                 <p>تنظيم المواعيد والجدولة الزمني.</p>
               </div>
               <div className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl">
                 <span className="text-2xl">⚡</span>
                 <p>إدخال بيانات التاريخ تلقائياً دون تعب.</p>
               </div>
               <div className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl">
                 <span className="text-2xl">📊</span>
                 <p>تحليل البيانات بناءً على الفترات الزمنية.</p>
               </div>
               <div className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl">
                 <span className="text-2xl">⏰</span>
                 <p>متابعة الوقت بدقة في التقارير.</p>
               </div>
            </div>
          </div>
        </section>
      </div>

      {/* أزرار التنقل */}
      <div className="mt-16 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <Link 
          href="/unit2/lesson3" 
          className="w-full md:w-auto px-10 py-4 rounded-2xl font-bold text-slate-500 border-2 border-slate-200 hover:bg-slate-50 transition-all text-center"
        >
          ← الدرس السابق: دوال البحث
        </Link>

        <Link 
          href="/unit2/exame" 
          className="w-full md:w-auto bg-blue-600 text-white px-12 py-4 rounded-2xl font-black text-xl shadow-xl hover:bg-blue-800 hover:scale-105 transition-all text-center flex items-center justify-center gap-2"
        >
          <span>اختبار الوحدة الثانية</span>
          <span className="text-2xl">📝</span>
        </Link>
      </div>
    </div>
  );
}