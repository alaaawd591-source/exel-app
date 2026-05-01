import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[70vh] p-8 bg-white" dir="rtl">
      
      {/* القسم العلوي: ترحيب وشعار */}
      <div className="text-center mb-12">
        <div className="w-32 h-32 bg-[#f3f4f6] rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
          <span className="text-7xl">📊</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight">
          منصة <span className="text-excel-green">Excel</span> التعليمية
        </h1>
        <p className="text-xl md:text-2xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
          خطوتك الأولى لاحتراف الجداول الإلكترونية. تعلم، تدرب، وأنجز مهامك بكفاءة عالية.
        </p>
      </div>

      {/* زر الدخول للوحدات - المحور الأساسي للصفحة */}
      <div className="w-full max-w-md mb-20">
        <Link 
          href="/units" 
          className="group block w-full bg-excel-green text-white text-2xl font-black py-7 px-10 rounded-3xl shadow-xl hover:bg-excel-dark transition-all duration-300 transform hover:scale-105 text-center"
        >
          ابدأ رحلة التعلم 🚀
        </Link>
      </div>

      {/* قسم الميزات بأسلوب تعليمي منظم */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl">
        {[
          { title: "دروس مبسطة", desc: "شرح مفصل ومناسب للجميع" },
          { title: "تطبيقات عملية", desc: "أمثلة من واقع الحياة والعمل" },
          { title: "اختبارات تفاعلية", desc: "قوّم مستواك بعد كل وحدة" }
        ].map((item, index) => (
          <div key={index} className="p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:border-excel-green transition-colors">
            <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
            <p className="text-slate-500 text-lg">{item.desc}</p>
          </div>
        ))}
      </section>

    </main>
  );
}