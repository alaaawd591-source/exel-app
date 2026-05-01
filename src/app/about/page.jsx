export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto p-10 text-right" dir="rtl">
      <h1 className="text-4xl font-bold text-slate-900 mb-6">حول المنصة</h1>
      <div className="bg-excel-light p-8 rounded-3xl border-2 border-excel-green shadow-sm">
        <p className="text-xl leading-relaxed text-slate-800">
          منصة <strong>إكسيل للجميع</strong> هي مبادرة تعليمية تهدف لتمكين الأشخاص من ذوي الهمم لتعلم مهارات برنامج Excel. 
          نؤمن بأن التكنولوجيا هي مفتاح الاستقلالية والنجاح، ونهدف من خلال هذا المحتوى المبسط إلى فتح أبواب العمل الحر والربح عبر الإنترنت لكل متعلم.
        </p>
      </div>
      
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">قيمنا:</h2>
        <ul className="list-disc list-inside space-y-2 text-slate-700 text-lg">
          <li>سهولة الوصول للجميع.</li>
          <li>التعلم التطبيقي والعملي.</li>
          <li>دعم التمكين الاقتصادي.</li>
        </ul>
      </div>
    </div>
  );
}