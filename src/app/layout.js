import "./globals.css";

export const metadata = {
  title: "منصة تعلم Excel لذوي الهمم",
  description: "طريقك لاحتراف إكسيل والربح منه بسهولة",
};

export default function RootLayout({ children }) {
  // كلاس موحد للأزرار
  const navButtonStyle = "bg-white border-2 border-slate-200 hover:border-excel-green hover:text-excel-green px-5 py-2 rounded-xl font-bold text-slate-700 transition-all shadow-sm";

  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased bg-[#f3f4f6] min-h-screen font-sans text-slate-900">
        
        <header className="bg-[#f3f4f6] border-b border-slate-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-excel-green rounded-lg shadow-sm"></div>
              <span className="text-xl font-bold text-excel-dark tracking-tight">إكسيل للجميع</span>
            </div>
            
            <nav className="flex gap-3 items-center">
              <a href="/" className={navButtonStyle}>الرئيسية</a>
              <a href="/units" className={navButtonStyle}>الوحدات</a>
              
              {/* زر الاختبار النهائي المضاف حديثاً */}
              <a href="/final-ex" className={navButtonStyle}>الاختبار النهائي</a>
              
              <a href="/about" className={navButtonStyle}>حول المنصة</a>
            </nav>
          </div>
        </header>

        <main className="max-w-7xl mx-auto p-6">
          {children}
        </main>

        <footer className="py-10 text-center text-slate-400 border-t border-slate-50 mt-20">
          <p>© 2026 منصة تعليم إكسيل - مخصص لدعم ذوي الهمم</p>
        </footer>
      </body>
    </html>
  );
}