"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function UnitOneTest() {
  const [score, setScore] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const questions = [
    { q: "برنامج Excel يُستخدم في:", options: ["الرسم فقط", "كتابة البيانات والحسابات", "مشاهدة الفيديو", "الألعاب"], ans: 1 },
    { q: "الخلية في Excel هي:", options: ["برنامج", "زر", "مربع لإدخال البيانات", "ملف"], ans: 2 },
    { q: "مثال على اسم خلية:", options: ["1A", "A1", "AA", "11"], ans: 1 },
    { q: "الصفوف في Excel تكون:", options: ["حروف", "أرقام", "صور", "ألوان"], ans: 1 },
    { q: "الأعمدة في Excel تكون:", options: ["أرقام", "حروف", "كلمات", "رموز"], ans: 1 },
    { q: "لإدخال معادلة في Excel نبدأ بـ:", options: ["+", "=", "-", "*"], ans: 1 },
    { q: "علامة الجمع في Excel هي:", options: ["*", "-", "+", "/"], ans: 2 },
    { q: "علامة الضرب في Excel هي:", options: ["*", "+", "-", "="], ans: 0 },
    { q: "إجراء القسمة نستخدم:", options: ["*", "/", "+", "-"], ans: 1 },
    { q: "دالة SUM تستخدم في:", options: ["الطباعة", "الجمع", "الحذف", "الرسم"], ans: 1 },
    { q: "دالة AVERAGE تعني:", options: ["أكبر رقم", "أصغر رقم", "المتوسط", "الجمع"], ans: 2 },
    { q: "دالة MAX تعني:", options: ["أصغر قيمة", "أكبر قيمة", "المتوسط", "العد"], ans: 1 },
    { q: "دالة MIN تعني:", options: ["أكبر قيمة", "أصغر قيمة", "جمع", "طرح"], ans: 1 },
    { q: "دالة COUNT تستخدم في:", options: ["العد", "الجمع", "الطرح", "القسمة"], ans: 0 },
    { q: "تنسيق البيانات يعني:", options: ["حذف البيانات", "تغيير شكل البيانات", "إغلاق الملف", "نسخ الملف"], ans: 1 },
    { q: "يمكن تغيير لون الخط داخل:", options: ["الخلايا", "الملف", "الجهاز", "الإنترنت"], ans: 0 },
    { q: "الخلية النشطة هي:", options: ["غير المحددة", "المحددة حاليًا", "المحذوفة", "الفارغة دائمًا"], ans: 1 },
    { q: "يمكن إدخال البيانات بالضغط على:", options: ["Esc", "Enter", "Ctrl", "Shift"], ans: 1 },
    { q: "لنسخ البيانات نستخدم:", options: ["Copy", "Delete", "Close", "Save"], ans: 0 },
    { q: "برنامج Excel يساعدنا على:", options: ["اللعب", "تنظيم وحساب البيانات", "الرسم فقط", "مشاهدة الصور"], ans: 1 },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    let currentScore = 0;
    questions.forEach((question, index) => {
      if (parseInt(formData.get(`q${index}`)) === question.ans) {
        currentScore++;
      }
    });
    setScore(currentScore);
    setSubmitted(true);
    window.scrollTo(0, 0);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 text-right bg-white min-h-screen" dir="rtl">
      <header className="mb-10 text-center">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">📝 اختبار الوحدة الأولى</h1>
        <p className="text-slate-600 text-lg font-medium">اختبر معلوماتك في أساسيات Microsoft Excel</p>
      </header>

      {submitted && (
        <div className={`mb-10 p-8 rounded-3xl text-center shadow-2xl transition-all ${score >= 10 ? 'bg-excel-green text-white' : 'bg-red-500 text-white'}`}>
          <h2 className="text-3xl font-black mb-2">
            {score >= 15 ? "ممتاز! أنت محترف Excel 🌟" : score >= 10 ? "أحسنت! نتيجة جيدة 👍" : "حاول مرة أخرى 📚"}
          </h2>
          <p className="text-2xl font-bold">لقد حصلت على: {score} من {questions.length}</p>
          <button onClick={() => window.location.reload()} className="mt-4 bg-white text-slate-900 px-6 py-2 rounded-full font-bold hover:bg-slate-100 transition-colors">
            إعادة الاختبار
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {questions.map((item, index) => (
          <div key={index} className="p-6 md:p-8 rounded-3xl border-2 border-slate-100 hover:border-excel-green/30 transition-all bg-white shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex gap-3">
              <span className="bg-slate-100 text-slate-500 w-8 h-8 rounded-lg flex items-center justify-center text-sm">{index + 1}</span>
              {item.q}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {item.options.map((option, optIndex) => (
                <label key={optIndex} className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors group">
                  <input 
                    type="radio" 
                    name={`q${index}`} 
                    value={optIndex} 
                    required 
                    className="w-5 h-5 accent-excel-green"
                  />
                  <span className="text-lg text-slate-700 group-hover:text-slate-900">{option}</span>
                </label>
              ))}
            </div>
          </div>
        ))}

        <div className="flex flex-col md:flex-row gap-4 pt-10">
          {!submitted && (
            <button 
              type="submit" 
              className="w-full bg-excel-green text-white py-5 rounded-2xl font-black text-2xl shadow-xl hover:bg-excel-dark hover:scale-[1.02] transition-all"
            >
              إرسال الإجابات وتصحيح الاختبار
            </button>
          )}
          <Link 
            href="/units" 
            className="w-full md:w-1/3 bg-slate-100 text-slate-600 py-5 rounded-2xl font-bold text-xl text-center hover:bg-slate-200 transition-all"
          >
            العودة للوحدات
          </Link>
        </div>
      </form>
    </div>
  );
}