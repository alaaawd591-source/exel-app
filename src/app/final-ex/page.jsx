"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function FinalExamPage() {
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const questions = [
    { q: "ما هو الرمز الذي تبدأ به أي معادلة في إكسيل؟", a: ["+", "-", "=", "/"], correct: 2 },
    { q: "أي دالة تستخدم لجمع مجموعة من الأرقام؟", a: ["MIN", "MAX", "SUM", "AVERAGE"], correct: 2 },
    { q: "الاختصار المستخدم لنسخ خلية هو:", a: ["Ctrl+V", "Ctrl+X", "Ctrl+C", "Ctrl+Z"], correct: 2 },
    { q: "ما هي الدالة التي تحسب المتوسط الحسابي؟", a: ["SUM", "COUNT", "AVERAGE", "IF"], correct: 2 },
    { q: "كيف نرمز للعمود في إكسيل؟", a: ["بالأرقام", "بالحروف", "بالرموز", "بالألوان"], correct: 1 },
    { q: "الخلية النشطة يحيط بها:", a: ["خط أحمر", "إطار سميك", "دائرة", "لا شيء"], correct: 1 },
    { q: "دالة VLOOKUP تستخدم لـ:", a: ["الجمع", "البحث الرأسي", "التلوين", "الحذف"], correct: 1 },
    { q: "لإدراج تاريخ اليوم نستخدم:", a: ["TIME", "NOW", "TODAY", "DATE"], correct: 2 },
    { q: "الاختصار Ctrl + Z يستخدم لـ:", a: ["الحفظ", "التراجع", "الطباعة", "القص"], correct: 1 },
    { q: "دالة IF تستخدم لـ:", a: ["الجمع", "التحقق من شرط", "الترتيب", "الحذف"], correct: 1 },
    { q: "امتداد ملف إكسيل هو:", a: [".docx", ".xlsx", ".pptx", ".pdf"], correct: 1 },
    { q: "لدمج الخلايا نستخدم:", a: ["Wrap Text", "Merge & Center", "Filter", "Sort"], correct: 1 },
    { q: "دالة COUNT تحسب:", a: ["المجموع", "عدد الخلايا الرقمية", "أكبر رقم", "الخط"], correct: 1 },
    { q: "لتثبيت خلية نستخدم:", a: ["&", "%", "$", "@"], correct: 2 },
    { q: "أداة إخفاء البيانات هي:", a: ["Sort", "Filter", "Chart", "Formatting"], correct: 1 },
    { q: "دالة MAX تعطينا:", a: ["أصغر", "مجموع", "أكبر", "متوسط"], correct: 2 },
    { q: "برنامج إكسيل هو:", a: ["نصوص", "جداول إلكترونية", "عرض", "متصفح"], correct: 1 },
    { q: "Ctrl + S يستخدم لـ:", a: ["البحث", "الحفظ", "فتح", "إغلاق"], correct: 1 },
    { q: "تقاطع الصف والعمود يسمى:", a: ["جدول", "خلية", "ورقة", "ملف"], correct: 1 },
    { q: "دالة MIN تعطينا:", a: ["أكبر", "أصغر", "العدد", "الوقت"], correct: 1 },
    { q: "لتغيير اتجاه الصفحة نذهب لـ:", a: ["Insert", "Data", "Page Layout", "View"], correct: 2 },
    { q: "التنسيق الشرطي يغير:", a: ["شكل الخلية بناءً على قيمتها", "المجموع", "الرسم", "الحماية"], correct: 0 },
    { q: "CONCAT تربط:", a: ["الأرقام", "النصوص", "الأوراق", "الصور"], correct: 1 },
    { q: "Ctrl + P يستخدم لـ:", a: ["الطباعة", "اللصق", "المعاينة", "الخروج"], correct: 0 },
    { q: "رسم بياني نستخدم تبويب:", a: ["File", "Home", "Insert", "Review"], correct: 2 },
    { q: "دالة التاريخ والوقت:", a: ["TODAY", "NOW", "TIME", "DATE"], correct: 1 },
    { q: "العمل الحر يسمى:", a: ["Gaming", "Freelancing", "Study", "Social"], correct: 1 },
    { q: "COUNTIF تحسب بناءً على:", a: ["اللون", "شرط", "الخط", "المكان"], correct: 1 },
    { q: "Ctrl + V يستخدم لـ:", a: ["النسخ", "اللصق", "القص", "التحديد"], correct: 1 },
    { q: "الصف يرمز له بـ:", a: ["الحروف", "الأرقام", "الصور", "الأشكال"], correct: 1 },
    { q: "رسم بياني دائري:", a: ["Bar", "Line", "Pie", "Area"], correct: 2 },
    { q: "ترتيب من أ-ي نستخدم:", a: ["Filter", "Sort A-Z", "Wrap", "Find"], correct: 1 },
    { q: "TEXTJOIN لـ:", a: ["دمج النصوص", "الجمع", "البحث", "المتوسط"], correct: 0 },
    { q: "مفتاح F2 يستخدم لـ:", a: ["حفظ", "تعديل خلية", "حذف", "إغلاق"], correct: 1 },
    { q: "خطأ المعادلة يبدأ بـ:", a: ["#", "@", "&", "!"], correct: 0 },
    { q: "لحذف المحتوى نضغط:", a: ["Backspace", "Delete", "Space", "Shift"], correct: 1 },
    { q: "PRODUCT تعني:", a: ["الجمع", "الضرب", "القسمة", "الطرح"], correct: 1 },
    { q: "تجميد الصف في تبويب:", a: ["View", "Insert", "Home", "Data"], correct: 0 },
    { q: "Ctrl + A يستخدم لـ:", a: ["الحفظ", "التحديد", "النسخ", "الحذف"], correct: 1 },
    { q: "Charts وظيفتها:", a: ["إدخال بيانات", "تمثيل بصري", "نصوص", "لغة"], correct: 1 },
    { q: "تغيير لون الخلية:", a: ["Font", "Fill", "Borders", "Styles"], correct: 1 },
    { q: "دالة منطقية TRUE:", a: ["IF", "OR", "AND", "NOT"], correct: 0 },
    { q: "Ctrl + N يفتح:", a: ["ملفاً جديداً", "ملفاً قديماً", "الطباعة", "المساعدة"], correct: 0 },
    { q: "Data Entry تعني:", a: ["مواقع", "إدخال بيانات", "برمجة", "مونتاج"], correct: 1 },
    { q: "إخفاء صف بالزر:", a: ["Delete", "Hide", "Format", "Clear"], correct: 1 },
    { q: "UPPER تحول لـ:", a: ["صغير", "كبير", "أرقام", "تاريخ"], correct: 1 },
    { q: "Ctrl + B يجعل الخط:", a: ["مائلاً", "عريضاً", "تحته خط", "مخفياً"], correct: 1 },
    { q: "الورقة الواحدة تسمى:", a: ["Workbook", "Worksheet", "Table", "Range"], correct: 1 },
    { q: "LOWER تحول لـ:", a: ["كبير", "صغير", "عربية", "إنجليزية"], correct: 1 },
    { q: "الربح من إكسيل:", a: ["لا يمكن", "نعم", "صعب", "مستحيل"], correct: 1 }
  ];

  const handleSubmit = () => {
    let s = 0;
    questions.forEach((q, i) => { if (answers[i] === q.correct) s++; });
    setScore(s);
    setSubmitted(true);
    window.scrollTo(0, 0);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 text-right bg-white min-h-screen" dir="rtl">
      <h1 className="text-4xl font-black mb-8 text-center">الامتحان النهائي (50 سؤالاً)</h1>
      
      {!started && !submitted && (
        <div className="p-10 border-4 border-dashed rounded-3xl text-center bg-slate-50">
          <p className="text-xl mb-8">جاهزة للاختبار؟ بالتوفيق!</p>
          <button onClick={() => setStarted(true)} className="px-10 py-4 bg-excel-green text-white rounded-2xl font-bold text-2xl">بدء الامتحان</button>
        </div>
      )}

      {started && (
        <div className="space-y-6">
          {questions.map((q, i) => (
            <div key={i} className={`p-6 rounded-2xl border-2 ${submitted && (answers[i] === q.correct ? 'bg-green-50 border-green-500' : 'bg-red-50 border-red-500')}`}>
              <p className="font-bold text-lg mb-4">{i + 1}. {q.q}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {q.a.map((ans, idx) => (
                  <label key={idx} className={`p-4 rounded-xl border-2 cursor-pointer ${submitted && idx === q.correct ? 'border-green-500 bg-green-100' : 'border-slate-100'}`}>
                    <input type="radio" disabled={submitted} checked={answers[i] === idx} onChange={() => setAnswers({...answers, [i]: idx})} className="ml-2"/>
                    {ans}
                  </label>
                ))}
              </div>
            </div>
          ))}
          {!submitted && <button onClick={handleSubmit} className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold text-xl">تسليم الاختبار</button>}
        </div>
      )}

      {submitted && (
        <div className="mt-10 p-10 bg-excel-light text-center rounded-3xl border-4 border-excel-green">
          <h2 className="text-5xl font-black">درجتك: {score} / 50</h2>
          <Link href="/units" className="block mt-8 px-8 py-4 bg-excel-green text-white rounded-xl font-bold">العودة للوحدات</Link>
        </div>
      )}
    </div>
  );
}