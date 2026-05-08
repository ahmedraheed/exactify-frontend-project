export default function Footer() {
  return (
    <footer className="mt-12 border-t border-pink-200 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-bold text-slate-900">עלינו</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li><a href="#" className="hover:text-pink-600">תוקף הבית</a></li>
              <li><a href="#" className="hover:text-pink-600">קטלוג</a></li>
              <li><a href="#" className="hover:text-pink-600">אתר חדש</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-900">שירותים</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li><a href="#" className="hover:text-pink-600">תמיכה</a></li>
              <li><a href="#" className="hover:text-pink-600">מעקב הזמנות</a></li>
              <li><a href="#" className="hover:text-pink-600">החזרות</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-900">מדיניות</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li><a href="#" className="hover:text-pink-600">תנאי שימוש</a></li>
              <li><a href="#" className="hover:text-pink-600">מדיניות פרטיות</a></li>
              <li><a href="#" className="hover:text-pink-600">עוגיות</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-900">צור קשר</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li>טלפון: 1-800-CANDY</li>
              <li>אימייל: info@candy.co.il</li>
              <li>כתובת: רחוב הממתקים 123</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-200 pt-8 text-center text-sm text-slate-600">
          <p>&copy; 2026 קטלוג מוצרים. כל הזכויות שמורות.</p>
        </div>
      </div>
    </footer>
  );
}
