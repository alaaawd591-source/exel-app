import Link from 'next/link';

export default function LessonThree() {
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 text-right bg-white min-h-screen" dir="rtl">
      
      {/* مسار التنقل (Breadcrumbs) */}
      <nav className="mb-8 text-slate-500 flex items-center gap-2 text-sm">
        <Link href="/units" className="hover:text-excel-green transition-colors">الوحدات</Link>
        <span>/</span>
        <Link href="/unit1" className="hover:text-excel-green transition-colors">الوحدة الأولى</Link>
        <span>/</span>
        <span className="text-slate-900 font-bold">الدرس الثالث</span>
      </nav>

      {/* عنوان الدرس */}
      <header className="mb-12">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 border-r-8 border-excel-green pr-4 leading-tight">
          تنسيق البيانات داخل الجداول في برنامج Microsoft Excel
        </h1>
        <p className="text-xl text-slate-600 leading-relaxed font-medium">
          اجعل بياناتك تنطق بالوضوح والجمال والاحترافية.
        </p>
      </header>

      <div className="space-y-12">
        
        {/* مقدمة عن التنسيق */}
        <section className="prose prose-lg max-w-none">
          <div className="p-8 rounded-4xl border-2 border-slate-100 bg-white shadow-sm">
            <p className="text-lg text-slate-700 leading-loose mb-4">
              يُقصد بتنسيق البيانات داخل الجداول تحسين شكل البيانات داخل ورقة العمل، بحيث تصبح أكثر وضوحًا وتنظيمًا، مما يساعد على قراءتها وفهمها بسهولة.
            </p>
            <p className="text-lg text-slate-700 leading-loose">
              عند إدخال البيانات في برنامج Excel، قد تبدو بشكل عادي، ولكن باستخدام أدوات التنسيق يمكن تغيير شكل هذه البيانات لتكون أكثر ترتيبًا وجاذبية.
            </p>
          </div>
        </section>

        {/* الصورة التوضيحية (باسم 2) */}
        <section>
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <span className="w-10 h-10 bg-excel-green/10 text-excel-green rounded-xl flex items-center justify-center text-xl">🎨</span>
            أدوات التنسيق البصري
          </h2>
          <div className="w-full rounded-3xl overflow-hidden border-4 border-slate-100 shadow-xl">
            <img 
              src="/photo/2.png" 
              alt="تنسيق الجداول في إكسيل" 
              className="w-full h-auto object-cover"
            />
          </div>
        </section>

        {/* طرق تنسيق البيانات */}
        <section>
          <h2 className="text-2xl font-black text-slate-900 mb-8">أهم طرق تنسيق البيانات:</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border-2 border-slate-100 hover:border-excel-green transition-all shadow-sm">
              <h3 className="text-xl font-bold text-excel-green mb-3">نوع وحجم الخط</h3>
              <p className="text-slate-600 leading-relaxed">يمكنك تكبير أو تصغير الخط واختيار أنواع مريحة للعين، بالإضافة إلى تغيير لون الخط أو الخلفية لتمييز البيانات.</p>
            </div>

            <div className="p-6 rounded-2xl border-2 border-slate-100 hover:border-excel-green transition-all shadow-sm">
              <h3 className="text-xl font-bold text-excel-green mb-3">النص الغامق والمائل</h3>
              <p className="text-slate-600 leading-relaxed">استخدام النمط الغامق <strong>(Bold)</strong> أو المائل لإبراز العناوين ورؤوس الجداول بشكل واضح.</p>
            </div>

            <div className="p-6 rounded-2xl border-2 border-slate-100 hover:border-excel-green transition-all shadow-sm">
              <h3 className="text-xl font-bold text-excel-green mb-3">المحاذاة ودمج الخلايا</h3>
              <p className="text-slate-600 leading-relaxed">وضع النص في المنتصف أو اليمين، ودمج الخلايا لتكوين عناوين رئيسية كبيرة للجدول.</p>
            </div>

            <div className="p-6 rounded-2xl border-2 border-slate-100 hover:border-excel-green transition-all shadow-sm">
              <h3 className="text-xl font-bold text-excel-green mb-3">الحدود ونوع الأرقام</h3>
              <p className="text-slate-600 leading-relaxed">إضافة حدود للخلايا، وتنسيق الأرقام كنسب مئوية <strong>(%)</strong> أو عملات لتوضيح نوع البيانات.</p>
            </div>
          </div>
        </section>

        <footer className="bg-slate-900 text-white p-8 rounded-3xl text-center shadow-xl">
          <p className="text-lg leading-relaxed">
            تنسيق البيانات هو ما يعطي العمل طابعه الاحترافي ويجعله مريحاً للعين وسهلاً في الفهم.
          </p>
        </footer>
      </div>

      {/* أزرار التنقل السفلية - تم تعديل الزر هنا */}
      <div className="mt-16 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <Link 
          href="/unit1/lesson2" 
          className="w-full md:w-auto px-10 py-4 rounded-2xl font-bold text-slate-600 border-2 border-slate-200 hover:bg-slate-50 transition-all text-center"
        >
          ← الدرس السابق: إدخال البيانات
        </Link>

        <Link 
          href="/unit1/lesson4" 
          className="w-full md:w-auto bg-excel-green text-white px-12 py-4 rounded-2xl font-black text-xl shadow-xl hover:bg-excel-dark hover:scale-105 transition-all text-center flex items-center justify-center gap-2"
        >
          <span>الدرس التالي: العمليات الحسابية</span>
          <span className="text-2xl">→</span>
        </Link>
      </div>
    </div>
  );
}