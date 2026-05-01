"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function Unit3Exam() {
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const questions = [
    { id: 1, q: "برنامج Excel يستخدم في:", options: ["الرسم فقط", "تنظيم البيانات والحسابات", "تشغيل الألعاب", "الكتابة فقط"], correct: 1 },
    { id: 2, q: "تتكون ورقة العمل من:", options: ["صور", "صفوف وأعمدة", "فيديوهات", "أصوات"], correct: 1 },
    { id: 3, q: "الخلية هي:", options: ["مجموعة جداول", "تقاطع صف وعمود", "برنامج", "ملف"], correct: 1 },
    { id: 4, q: "لإدخال البيانات نستخدم:", options: ["لوحة المفاتيح", "الفأرة فقط", "الطابعة", "الكاميرا"], correct: 0 },
    { id: 5, q: "عند إدخال البيانات يجب:", options: ["خلط البيانات", "تنظيمها", "حذفها", "تجاهلها"], correct: 1 },
    { id: 6, q: "خاصية Sort تستخدم في:", options: ["حذف البيانات", "ترتيب البيانات", "رسم البيانات", "طباعة البيانات"], correct: 1 },
    { id: 7, q: "خاصية Filter تستخدم في:", options: ["عرض بيانات محددة", "حذف الملف", "تشغيل البرنامج", "تغيير اللغة"], correct: 0 },
    { id: 8, q: "تنسيق البيانات يساعد على:", options: ["صعوبة الفهم", "وضوح البيانات", "حذف البيانات", "إخفاء البيانات"], correct: 1 },
    { id: 9, q: "دالة SUM تستخدم في:", options: ["الطرح", "الجمع", "القسمة", "النصوص"], correct: 1 },
    { id: 10, q: "دالة AVERAGE تستخدم في:", options: ["العد", "المتوسط", "الطرح", "البحث"], correct: 1 },
    { id: 11, q: "دالة IF تستخدم في:", options: ["الرسم", "اتخاذ قرار", "الحذف", "النسخ"], correct: 1 },
    { id: 12, q: "الرسم البياني يستخدم في:", options: ["حذف البيانات", "عرض البيانات بشكل مرئي", "إخفاء البيانات", "الطباعة فقط"], correct: 1 },
    { id: 13, q: "من أنواع الرسوم البيانية:", options: ["النصي", "العمودي", "الصوتي", "الفيديو"], correct: 1 },
    { id: 14, q: "لإنشاء رسم بياني نذهب إلى:", options: ["Home", "Insert", "View", "File"], correct: 1 },
    { id: 15, q: "من خطوات العمل في Excel:", options: ["إدخال البيانات", "ترتيب البيانات", "تحليل البيانات", "كل ما سبق"], correct: 3 },
    { id: 16, q: "يمكن استخدام Excel في:", options: ["إدارة متجر", "حساب الأرباح", "تنظيم العمل", "كل ما سبق"], correct: 3 },
    { id: 17, q: "الربح يساوي:", options: ["المصروفات + الإيرادات", "الإيرادات - المصروفات", "الضرب", "القسمة"], correct: 1 },
    { id: 18, q: "التدريب على Excel يساعد في:", options: ["تقليل المهارات", "زيادة المهارات", "حذف البيانات", "إيقاف العمل"], correct: 1 },
    { id: 19, q: "الجدول المنظم يساعد في:", options: ["صعوبة القراءة", "سهولة الفهم", "حذف البيانات", "تعطيل البرنامج"], correct: 1 },
    { id: 20, q: "Excel مهم لأنه:", options: ["غير مفيد", "يساعد في العمل", "للترفيه فقط", "لا يستخدم"], correct: 1 },
  ];

  const handleOptionChange = (questionId, optionIndex) => {
    setAnswers({ ...answers, [questionId]: optionIndex });
  };

  const calculateScore = () => {
    let finalScore = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correct) finalScore++;
    });
    setScore(finalScore);
    setShowResults(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 text-right bg-white min-h-screen" dir="rtl">
      {/* Header */}
      <header className="mb-12 text-center">
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">📝 اختبار الوحدة الثالثة</h1>
        <p className="text-purple-600 font-bold text-xl">اختبر مهاراتك في برنامج Microsoft Excel</p>
      </header>

      {/* Result Card */}
      {showResults && (
        <div className="mb-10 p-8 rounded-3xl bg-purple-600 text-white text-center shadow-2xl animate-bounce">
          <h2 className="text-3xl font-black mb-2">درجتك هي: {score} من {questions.length}</h2>
          <p className="text-purple-100">{score >= 10 ? "أحسنتِ يا بطلة! استمري في الإبداع 🌟" : "حاولي مرة أخرى، الممارسة تجعلنا أفضل! 💪"}</p>
          <button onClick={() => window.location.reload()} className="mt-4 bg-white text-purple-600 px-6 py-2 rounded-full font-bold">إعادة الاختبار</button>
        </div>
      )}

      {/* Questions Form */}
      <div className="space-y-6">
        {questions.map((q, index) => (
          <div key={q.id} className={`p-6 rounded-3xl border-2 transition-all ${answers[q.id] !== undefined ? 'border-purple-200 bg-purple-50/30' : 'border-slate-100 bg-slate-50'}`}>
            <h3 className="text-lg font-bold text-slate-800 mb-4">
              <span className="text-purple-600 ml-2">{index + 1}.</span> {q.q}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {q.options.map((opt, i) => (
                <label key={i} className={`flex items-center gap-3 p-4 rounded-2xl cursor-pointer border-2 transition-all ${answers[q.id] === i ? 'border-purple-600 bg-white shadow-md' : 'border-transparent bg-white hover:border-slate-200'}`}>
                  <input
                    type="radio"
                    name={`question-${q.id}`}
                    className="w-5 h-5 text-purple-600"
                    onChange={() => handleOptionChange(q.id, i)}
                    disabled={showResults}
                  />
                  <span className={`${answers[q.id] === i ? 'font-bold text-purple-700' : 'text-slate-600'}`}>{opt}</span>
                </label>
              ))}
            </div>
            {showResults && answers[q.id] !== q.correct && (
              <p className="mt-3 text-red-500 text-sm font-bold">❌ الإجابة الصحيحة: {q.options[q.correct]}</p>
            )}
          </div>
        ))}
      </div>

      {/* Submit Button */}
      {!showResults && (
        <button
          onClick={calculateScore}
          disabled={Object.keys(answers).length < questions.length}
          className={`w-full mt-12 py-5 rounded-3xl font-black text-2xl shadow-xl transition-all ${Object.keys(answers).length < questions.length ? 'bg-slate-300 cursor-not-allowed' : 'bg-purple-600 text-white hover:bg-purple-800 transform hover:scale-[1.02]'}`}
        >
          {Object.keys(answers).length < questions.length ? `أجب على جميع الأسئلة (${Object.keys(answers).length}/${questions.length})` : "إنهاء الاختبار وعرض النتيجة 🚀"}
        </button>
      )}

      {/* Navigation Buttons */}
      <div className="mt-12 pt-8 border-t border-slate-100 flex justify-center">
        <Link href="/units" className="text-slate-500 font-bold hover:text-purple-600 transition-colors">العودة لقائمة الوحدات</Link>
      </div>
    </div>
  );
}