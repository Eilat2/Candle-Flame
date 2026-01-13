import React, { useEffect, useState } from 'react';
import { getCandles } from '../services/candleService'; // ✅ פונקציה שמביאה נרות מהשרת (API)
import CandleCard from '../components/CandleCard';       // ✅ כרטיס תצוגה לנר בודד
import banner from '../assets/banner.jpeg';              // ✅ תמונת רקע לדף הבית (דרך bundler)
import './HomePage.css'; // ✅ ודאי שיש את הקובץ הזה

export default function HomePage() {
  // ✅ סטייט לרשימת הנרות שמגיעים מהשרת
  const [candles, setCandles] = useState([]);
  // ✅ סטייט לשגיאה אפשרית בטעינת הנתונים
  const [error, setError] = useState(null);
  // ✅ סטייט לאפקט אנימציית fade-in לפתיח
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    // ✅ בקשת הנתונים מהשרת: getCandles() מחזירה פרומיס עם המערך של הנרות
    getCandles()
      .then(data => setCandles(data))       // שמירת התוצאה ל-state
      .catch(err => setError(err.message)); // טיפול בשגיאה בסיסית

    // ✅ טריגר קטן לאנימציית fade-in על תיבת ההקדמה
    setTimeout(() => setFadeIn(true), 200);
  }, []); // רץ פעם אחת כשהקומפוננטה נטענת

  // ✅ אם הייתה שגיאה בטעינה – מציגים הודעת שגיאה במקום התוכן
  if (error) {
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        שגיאה בטעינת הנתונים: {error}
      </div>
    );
  }

  return (
    <div
      className="homepage-container"
      style={{
        backgroundImage: `url(${banner})`, // ✅ שימוש בתמונת הרקע שהייבוא סיפק (URL מה-bundler)
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        padding: '20px',
        color: 'white'
      }}
    >
      {/* ✅ תיבת פתיח עם טקסט שיווקי + אנימציית fade-in */}
      <div
        className="intro-box"
        style={{
          opacity: fadeIn ? 1 : 0,
          transform: fadeIn ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 1s ease, transform 1s ease'
        }}
      >
        <p style={{ fontSize: '1.3rem', fontStyle: 'italic', color: '#6e4b2a' }}>
          Candles that make <strong>scents</strong>
        </p>
        <p
          style={{
            fontSize: '1.1rem',
            color: '#937b62',
            lineHeight: '1.6',
            maxWidth: '600px',
            margin: '15px auto'
          }}
        >
          ברוכים הבאים ל־Candle Flame – בית חם לנרות ריחניים בעבודת יד. <br />
          כל נר שלנו מיוצר באהבה מחומרים טבעיים, עם הקפדה על פרטים קטנים וריחות מרגשים. <br />
          ✨ כי לכל רגע מגיע הריח שלו ✨
        </p>
      </div>

      {/* ✅ כותרת מקטע המוצרים */}
      <h1 className="products-title">המוצרים שלנו</h1>

      {/* ✅ גריד של כרטיסי נרות: מציגים עד 9 פריטים ראשונים */}
      <div className="candles-grid">
        {candles.slice(0, 9).map(candle => (
          <CandleCard key={candle._id} candle={candle} />
        ))}
      </div>
    </div>
  );
}
