import Link from 'next/link';

export default function Unit2Lesson1() {
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 text-right bg-white min-h-screen" dir="rtl">
      
      {/* مسار التنقل */}
      <nav className="mb-8 text-slate-500 flex items-center gap-2 text-sm">
        <Link href="/units" className="hover:text-blue-600 transition-colors">الوحدات</Link>
        <span>/</span>
        <Link href="/unit2" className="hover:text-blue-600 transition-colors">الوحدة الثانية</Link>
        <span>/</span>
        <span className="text-slate-900 font-bold">الدرس الأول</span>
      </nav>

      {/* عنوان الدرس */}
      <header className="mb-12">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 border-r-8 border-blue-600 pr-4 leading-tight">
          📊 دوال الإحصاء في برنامج Microsoft Excel
        </h1>
      </header>

      <div className="space-y-12">
        
        {/* مقدمة الدرس */}
        <section className="prose prose-lg max-w-none">
          <div className="p-8 rounded-4xl border-2 border-slate-100 bg-blue-50/30 shadow-sm text-lg text-slate-700 leading-loose">
            تُستخدم دوال الإحصاء في برنامج Excel لتحليل البيانات الرقمية واستخراج معلومات مهمة مثل المتوسط، وأكبر قيمة، وأصغر قيمة، وعدد البيانات، وغيرها من القيم التي تساعد في فهم البيانات بسرعة ودقة.
            <div className="mt-4 font-bold text-blue-700">
              📌 تذكر: تبدأ جميع الدوال بعلامة (=)، ثم اسم الدالة، ثم نطاق الخلايا مثل (A1:A5).
            </div>
          </div>
        </section>

        {/* من أين نحصل على الدوال؟ */}
        <section className="bg-slate-50 p-8 rounded-[2.5rem] border-2 border-slate-100">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2">
            <span className="text-blue-600 text-3xl">🧠</span> من أين نحصل على الدوال؟
          </h2>
          <div className="space-y-4">
            <p className="text-lg">يمكن الوصول إلى دوال الإحصاء من خلال:</p>
            <ul className="list-none space-y-3">
              <li className="flex items-center gap-2 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <span className="text-blue-600 font-bold">1.</span> تبويب <strong>Formulas (الصيغ)</strong> في الشريط العلوي.
              </li>
              <li className="flex items-center gap-2 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <span className="text-blue-600 font-bold">2.</span> اختيار <strong>Insert Function (إدراج دالة)</strong> 🔍 أو مجموعة <strong>Statistical (إحصائي)</strong> 📊.
              </li>
            </ul>
          </div>
        </section>

        {/* الصورة باسم 11 */}
        <section>
          <div className="w-full rounded-3xl overflow-hidden border-4 border-blue-100 shadow-2xl">
            <img 
              src="/photo/11.png" 
              alt="تبويب الدوال الإحصائية في إكسيل" 
              className="w-full h-auto"
            />
          </div>
          <p className="text-center mt-4 text-slate-500 italic">موقع تبويب Statistical داخل برنامج Excel</p>
        </section>

        {/* قائمة الدوال الإحصائية */}
        <section className="space-y-6">
          <h2 className="text-2xl font-black text-slate-900 mb-8 underline decoration-blue-200 underline-offset-8">أهم الدوال الإحصائية وكيفية استخدامها:</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* الدالة 1 */}
            <div className="p-6 rounded-2xl border-2 border-slate-100 bg-white hover:border-blue-400 transition-all">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm">1</span>
                <h3 className="text-xl font-bold text-slate-900 underline">AVERAGE</h3>
              </div>
              <p className="text-slate-600 mb-3 text-sm font-medium">حساب متوسط مجموعة من الأرقام.</p>
              <code className="block bg-slate-100 p-2 rounded text-blue-700 font-bold text-center mb-3 text-sm">=AVERAGE(A1:A5)</code>
              <p className="text-xs text-slate-400">المسار: Formulas ➜ Statistical ➜ AVERAGE</p>
            </div>

            {/* الدالة 2 */}
            <div className="p-6 rounded-2xl border-2 border-slate-100 bg-white hover:border-blue-400 transition-all">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm">2</span>
                <h3 className="text-xl font-bold text-slate-900 underline">MAX</h3>
              </div>
              <p className="text-slate-600 mb-3 text-sm font-medium">معرفة أكبر رقم في البيانات.</p>
              <code className="block bg-slate-100 p-2 rounded text-blue-700 font-bold text-center mb-3 text-sm">=MAX(A1:A5)</code>
              <p className="text-xs text-slate-400">المسار: Formulas ➜ Statistical ➜ MAX</p>
            </div>

            {/* الدالة 3 */}
            <div className="p-6 rounded-2xl border-2 border-slate-100 bg-white hover:border-blue-400 transition-all">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm">3</span>
                <h3 className="text-xl font-bold text-slate-900 underline">MIN</h3>
              </div>
              <p className="text-slate-600 mb-3 text-sm font-medium">معرفة أصغر رقم في البيانات.</p>
              <code className="block bg-slate-100 p-2 rounded text-blue-700 font-bold text-center mb-3 text-sm">=MIN(A1:A5)</code>
              <p className="text-xs text-slate-400">المسار: Formulas ➜ Statistical ➜ MIN</p>
            </div>

            {/* الدالة 4 */}
            <div className="p-6 rounded-2xl border-2 border-slate-100 bg-white hover:border-blue-400 transition-all">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm">4</span>
                <h3 className="text-xl font-bold text-slate-900 underline">COUNT</h3>
              </div>
              <p className="text-slate-600 mb-3 text-sm font-medium">عدّ الخلايا التي تحتوي على أرقام فقط.</p>
              <code className="block bg-slate-100 p-2 rounded text-blue-700 font-bold text-center mb-3 text-sm">=COUNT(A1:A5)</code>
              <p className="text-xs text-slate-400">المسار: Formulas ➜ Statistical ➜ COUNT</p>
            </div>

            {/* الدالة 5 */}
            <div className="p-6 rounded-2xl border-2 border-slate-100 bg-white hover:border-blue-400 transition-all">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm">5</span>
                <h3 className="text-xl font-bold text-slate-900 underline">COUNTA</h3>
              </div>
              <p className="text-slate-600 mb-3 text-sm font-medium">عدّ كل الخلايا التي تحتوي على بيانات.</p>
              <code className="block bg-slate-100 p-2 rounded text-blue-700 font-bold text-center mb-3 text-sm">=COUNTA(A1:A5)</code>
              <p className="text-xs text-slate-400">المسار: Formulas ➜ Statistical ➜ COUNTA</p>
            </div>

            {/* الدالة 6 */}
            <div className="p-6 rounded-2xl border-2 border-slate-100 bg-white hover:border-blue-400 transition-all">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm">6</span>
                <h3 className="text-xl font-bold text-slate-900 underline">MEDIAN</h3>
              </div>
              <p className="text-slate-600 mb-3 text-sm font-medium">إيجاد القيمة الوسطى في البيانات.</p>
              <code className="block bg-slate-100 p-2 rounded text-blue-700 font-bold text-center mb-3 text-sm">=MEDIAN(A1:A5)</code>
              <p className="text-xs text-slate-400">المسار: Formulas ➜ Statistical ➜ MEDIAN</p>
            </div>

            {/* الدالة 7 */}
            <div className="p-6 rounded-2xl border-2 border-slate-100 bg-white hover:border-blue-400 transition-all md:col-span-2">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm">7</span>
                <h3 className="text-xl font-bold text-slate-900 underline">MODE</h3>
              </div>
              <p className="text-slate-600 mb-3 text-sm font-medium">إيجاد القيمة الأكثر تكراراً (المنوال).</p>
              <code className="block bg-slate-100 p-2 rounded text-blue-700 font-bold text-center mb-3 text-sm">=MODE(A1:A5)</code>
              <p className="text-xs text-slate-400 text-center">المسار: Formulas ➜ Statistical ➜ MODE</p>
            </div>

          </div>
        </section>

        {/* ختام الدرس */}
        <footer className="bg-blue-900 text-white p-8 rounded-3xl text-center shadow-xl">
          <p className="text-lg">تُسهل هذه الدوال التعامل مع كميات ضخمة من البيانات وتحليلها بدقة متناهية.</p>
        </footer>
      </div>

      {/* أزرار التنقل */}
      <div className="mt-16 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <Link href="/units" className="w-full md:w-auto px-10 py-4 rounded-2xl font-bold text-slate-500 border-2 border-slate-200 hover:bg-slate-50 text-center">
          العودة للوحدات
        </Link>
        <Link href="/unit2/lesson2" className="w-full md:w-auto bg-blue-600 text-white px-12 py-4 rounded-2xl font-black text-xl shadow-xl hover:bg-blue-700 transition-all text-center">
          الدرس التالي ⮕
        </Link>
      </div>
    </div>
  );
}