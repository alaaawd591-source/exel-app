import Link from 'next/link';
import Image from 'next/image';

export default function LessonOne() {
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 text-right bg-white min-h-screen" dir="rtl">
      
      {/* مسار التنقل */}
      <nav className="mb-8 text-slate-500 flex items-center gap-2 text-sm">
        <Link href="/units" className="hover:text-excel-green transition-colors">الوحدات</Link>
        <span>/</span>
        <Link href="/unit1" className="hover:text-excel-green transition-colors">الوحدة الأولى</Link>
        <span>/</span>
        <span className="text-slate-900 font-bold">الدرس الأول</span>
      </nav>

      {/* عنوان الدرس */}
      <header className="mb-12">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 border-r-8 border-excel-green pr-4 leading-tight">
          التعرف على برنامج Microsoft Excel وواجهة العمل
        </h1>
      </header>

      <div className="space-y-10 text-lg text-slate-700 leading-relaxed">
        
        {/* المحتوى النصي */}
        <p>
          يُعد برنامج <strong>Excel</strong> من أهم البرامج التي تُستخدم على الحاسوب لتنظيم البيانات وإجراء العمليات الحسابية بسهولة. ويساعد هذا البرنامج المستخدم على كتابة المعلومات في شكل جداول مرتبة، مما يسهل فهمها واستخدامها.
        </p>

        <p>
          برنامج Excel هو برنامج جداول إلكترونية، ويُستخدم في إدخال البيانات مثل الأرقام والكلمات، كما يمكن من خلاله إجراء عمليات حسابية بسيطة مثل الجمع والطرح، بالإضافة إلى عرض البيانات بطريقة منظمة.
        </p>

        {/* حاوية الصورة */}
        <div className="my-10">
          <h2 className="text-xl font-black text-slate-900 mb-4">واجهة عمل البرنامج</h2>
          <div className="relative w-full aspect-video rounded-3xl overflow-hidden border-4 border-slate-100 shadow-xl bg-slate-100">
            {/* هنا تم وضع الصورة بالمسار الذي طلبتِه */}
            <Image 
              src="/photo/1.png" 
              alt="واجهة برنامج Excel" 
              fill 
              className="object-cover"
            />
          </div>
        </div>

        <p>
          عند فتح برنامج Excel، تظهر أمامنا شاشة تُسمى <strong>"واجهة العمل"</strong>، وهي المكان الذي يتم من خلاله إدخال البيانات والتعامل مع البرنامج. وتتكون واجهة العمل من عدة أجزاء رئيسية:
        </p>

        {/* المكونات */}
        <div className="grid gap-6">
          <div className="p-6 bg-slate-50 rounded-2xl border-r-4 border-excel-green">
            <h3 className="font-bold text-excel-green mb-2">ورقة العمل (Worksheet)</h3>
            <p>تُعد الجزء الأساسي في البرنامج، وهي تشبه صفحة من كراسة مربعات، حيث تتكون من مجموعة من الصفوف والأعمدة. الصفوف تكون أفقية ومُرقمة بالأرقام (1، 2، 3...)، بينما الأعمدة تكون رأسية ومُرمزة بالحروف (A، B، C...).</p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border-r-4 border-excel-green">
            <h3 className="font-bold text-excel-green mb-2">الخلية (Cell)</h3>
            <p>ينتج عن تقاطع الصف مع العمود مربع يُسمى "خلية"، وهي المكان الذي يتم فيه إدخال البيانات. ولكل خلية اسم خاص يتكون من حرف العمود ورقم الصف، مثل (A1) أو (B2).</p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border-r-4 border-excel-green">
            <h3 className="font-bold text-excel-green mb-2">الشريط (Ribbon)</h3>
            <p>يوجد في أعلى الشاشة، وهو يحتوي على مجموعة من الأدوات التي تساعد المستخدم في تنسيق البيانات، مثل تغيير حجم الخط أو لونه، أو إدراج عناصر مختلفة.</p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border-r-4 border-excel-green">
            <h3 className="font-bold text-excel-green mb-2">شريط الصيغة (Formula Bar)</h3>
            <p>هو المكان الذي يمكن من خلاله كتابة البيانات أو إدخال المعادلات الحسابية، مثل عمليات الجمع.</p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border-r-4 border-excel-green">
            <h3 className="font-bold text-excel-green mb-2">أوراق العمل (Sheet Tabs)</h3>
            <p>توجد في أسفل الشاشة، وهي صفحات متعددة داخل نفس الملف، يمكن التنقل بينها بسهولة وإضافة أوراق جديدة حسب الحاجة.</p>
          </div>
        </div>

        <p className="font-bold text-slate-900 mt-8">
          يساعد التعرف على هذه المكونات الأساسية لبرنامج Excel على استخدامه بطريقة صحيحة، ويُعد خطوة أولى نحو تعلم مهارات التعامل مع البيانات وتنظيمها بشكل فعال.
        </p>

      </div>

      {/* أزرار التنقل */}
      <div className="mt-16 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <Link href="/unit1" className="px-10 py-4 rounded-2xl font-bold text-slate-600 border-2 border-slate-200 hover:bg-slate-50 transition-all text-center">
          العودة للوحدة الأولى
        </Link>
        <Link href="/unit1/lesson2" className="bg-excel-green text-white px-12 py-4 rounded-2xl font-black text-xl shadow-xl hover:bg-excel-dark transition-all text-center">
          الدرس التالي
        </Link>
      </div>
    </div>
  );
}