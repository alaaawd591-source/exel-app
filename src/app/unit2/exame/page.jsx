"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function Unit2Exam() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  const questions = [
    { q: "جميع الدوال في Excel تبدأ بـ:", options: ["+", "-", "=", "*"], ans: "=" },
    { q: "دالة SUM تستخدم في:", options: ["الطرح", "الجمع", "القسمة", "النصوص"], ans: "الجمع" },
    { q: "دالة AVERAGE تعني:", options: ["أكبر قيمة", "أصغر قيمة", "المتوسط", "العد"], ans: "المتوسط" },
    { q: "دالة MAX تستخدم لإيجاد:", options: ["أصغر رقم", "أكبر رقم", "المتوسط", "النص"], ans: "أكبر رقم" },
    { q: "دالة MIN تستخدم لإيجاد:", options: ["أكبر رقم", "أصغر رقم", "المتوسط", "الجمع"], ans: "أصغر رقم" },
    { q: "دالة COUNT تستخدم في:", options: ["عد الأرقام فقط", "جمع النصوص", "الطباعة", "التلوين"], ans: "عد الأرقام فقط" },
    { q: "دالة COUNTA تستخدم في:", options: ["عد الخلايا الفارغة", "عد كل البيانات", "الطرح", "القسمة"], ans: "عد كل البيانات" },
    { q: "دالة IF تستخدم في:", options: ["الرسم", "اتخاذ قرار حسب شرط", "الطباعة", "التلوين"], ans: "اتخاذ قرار حسب شرط" },
    { q: "دالة AND تعني:", options: ["شرط واحد", "كل الشروط صحيحة", "لا يوجد شرط", "جمع الأرقام"], ans: "كل الشروط صحيحة" },
    { q: "دالة OR تعني:", options: ["شرط واحد على الأقل صحيح", "كل الشروط خطأ", "جمع", "طرح"], ans: "شرط واحد على الأقل صحيح" },
    { q: "دالة VLOOKUP تستخدم في:", options: ["الجمع", "البحث في عمود", "الطباعة", "التلوين"], ans: "البحث في عمود" },
    { q: "دالة LEFT تستخدم في:", options: ["استخراج من بداية النص", "جمع الأرقام", "القسمة", "التاريخ"], ans: "استخراج من بداية النص" },
    { q: "دالة RIGHT تستخدم في:", options: ["بداية النص", "نهاية النص", "المتوسط", "الشرط"], ans: "نهاية النص" },
    { q: "دالة LEN تستخدم في:", options: ["عد الحروف", "جمع الأرقام", "البحث", "الشرط"], ans: "عد الحروف" },
    { q: "دالة CONCAT تستخدم في:", options: ["حذف النص", "دمج النصوص", "القسمة", "الطرح"], ans: "دمج النصوص" },
    { q: "دالة TODAY تعرض:", options: ["الوقت فقط", "التاريخ فقط", "النصوص", "الأرقام"], ans: "التاريخ فقط" },
    { q: "دالة NOW تعرض:", options: ["التاريخ فقط", "الوقت فقط", "التاريخ والوقت", "النصوص"], ans: "التاريخ والوقت" },
    { q: "دالة YEAR تستخدم في:", options: ["استخراج السنة", "استخراج اليوم", "الجمع", "النصوص"], ans: "استخراج السنة" },
    { q: "دالة TIME تستخدم في:", options: ["تكوين وقت", "جمع أرقام", "نصوص", "بحث"], ans: "تكوين وقت" },
    { q: "مكان الدوال في Excel يوجد في:", options: ["Home", "Insert", "Formulas", "View"], ans: "Formulas" },
  ];

  const handleAnswerClick = (option) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(option);
    const correct = option === questions[currentQuestion].ans;
    setIsCorrect(correct);
    if (correct) setScore(score + 1);

    setTimeout(() => {
      const nextQuestion = currentQuestion + 1;
      if (nextQuestion < questions.length) {
        setCurrentQuestion(nextQuestion);
        setSelectedAnswer(null);
        setIsCorrect(null);
      } else {
        setShowScore(true);
      }
    }, 1000);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 md:p-10 text-right bg-slate-50 min-h-screen" dir="rtl">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-black text-slate-900 mb-2">📝 اختبار الوحدة الثانية</h1>
        <p className="text-blue-600 font-bold">دوال الإحصاء، المنطق، البحث، والتاريخ</p>
      </header>

      {showScore ? (
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl text-center border-4 border-blue-100 animate-in fade-in zoom-in duration-500">
          <div className="text-6xl mb-6">🏆</div>
          <h2 className="text-3xl font-black mb-4">أحسنتِ! لقد أنهيتِ الاختبار</h2>
          <div className="text-5xl font-black text-blue-600 mb-6">
            {score} / {questions.length}
          </div>
          <p className="text-slate-600 mb-10 text-lg">
            {score >= 10 ? "مستوى ممتاز، أنتِ الآن جاهزة للمستوى المتقدم!" : "مراجعة جيدة، يمكنكِ المحاولة مرة أخرى لتحسين النتيجة."}
          </p>
          <Link href="/units" className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all block text-center">
            العودة لقائمة الوحدات
          </Link>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border-2 border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full font-bold">
              السؤال {currentQuestion + 1} من {questions.length}
            </span>
            <div className="w-1/2 bg-slate-100 h-2 rounded-full overflow-hidden">
               <div className="bg-blue-600 h-full transition-all duration-500" style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}></div>
            </div>
          </div>

          <h2 className="text-2xl font-black text-slate-900 mb-8 leading-tight">
            {questions[currentQuestion].q}
          </h2>

          <div className="grid grid-cols-1 gap-4">
            {questions[currentQuestion].options.map((option, index) => {
              let btnClass = "p-5 text-right rounded-2xl border-2 font-bold transition-all flex justify-between items-center ";
              
              if (selectedAnswer === option) {
                btnClass += isCorrect ? "bg-green-50 border-green-500 text-green-700" : "bg-red-50 border-red-500 text-red-700";
              } else {
                btnClass += "bg-white border-slate-100 hover:border-blue-400 hover:bg-blue-50";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerClick(option)}
                  disabled={selectedAnswer !== null}
                  className={btnClass}
                >
                  <span>{option}</span>
                  {selectedAnswer === option && (
                    <span>{isCorrect ? "✅" : "❌"}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}