import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from '../context/CartContext';
import CartSidebar from './CartSidebar';
import { Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
  // ✅ לוקחים מה־CartContext את סך הכמות בעגלה ואת הסכום הכולל (לתצוגה בכפתור העגלה)
  const { totalItems, totalPrice } = useContext(CartContext);

  // ✅ סטייט מקומי: האם המגירה (Sidebar) של העגלה פתוחה, והאם מצב כהה פעיל
  const [cartOpen, setCartOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // ✅ טעינת העדפה שמורה של מצב כהה מ־localStorage בעת טעינת הקומפוננטה
  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode) setDarkMode(savedMode === 'true'); // מאחסנים כמחרוזת 'true'/'false'
  }, []);

  // ✅ כל שינוי ב־darkMode – נשמר ל־localStorage (כדי לזכור לרענון הבא)
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  // ✅ הוספה/הסרה של מחלקות CSS על <body> כדי להחליף בין מצב כהה/בהיר
  // (המחלקות מוגדרות ב-public/index.html בבלוק ה-<style>)
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
  }, [darkMode]);

  // ✅ החלפת מצב כהה/בהיר בלחיצה על הכפתור
  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  return (
    <>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 30px',
          backgroundColor: darkMode ? '#222' : '#fff', // צבע הרקע לפי מצב כהה/בהיר
          boxShadow: darkMode
            ? '0 2px 8px rgba(255, 255, 255, 0.1)'
            : '0 2px 8px rgba(0,0,0,0.1)',
          position: 'relative',   // מאפשר למקם את הכותרת במרכז ע"י position:absolute
          direction: 'rtl',       // פריסה מימין לשמאל (עברית)
          fontFamily: "'Playfair Display', serif",
          color: darkMode ? '#ddd' : '#222',
          transition: 'all 0.3s ease',
        }}
      >
        {/* ✅ כפתור העגלה (פותח/סוגר את המגירה מצד ימין) */}
        <button
          onClick={() => setCartOpen(!cartOpen)}
          style={{
            position: 'relative',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '24px',
            width: '120px',
            color: darkMode ? '#c9b17b' : '#444',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            gap: '10px',
            fontWeight: '600',
            transition: 'color 0.3s',
          }}
          aria-label="Open cart"
          // שינוי צבע במעבר עכבר (onMouseEnter/Leave) – אפקט חזותי קטן
          onMouseEnter={e => (e.currentTarget.style.color = darkMode ? '#e5d18f' : '#b08d57')}
          onMouseLeave={e => (e.currentTarget.style.color = darkMode ? '#c9b17b' : '#444')}
        >
          🛒
          {totalItems > 0 && (
            <>
              {/* ✅ באדג' עם מספר הפריטים בעגלה */}
              <span
                style={{
                  position: 'absolute',
                  bottom: '-8px',
                  right: '28px',
                  backgroundColor: '#b08d57',
                  borderRadius: '50%',
                  color: 'white',
                  padding: '3px 7px',
                  fontSize: '13px',
                  fontWeight: '700',
                  lineHeight: 1,
                  boxShadow: '0 0 5px rgba(176,141,87,0.7)',
                }}
              >
                {totalItems}
              </span>

              {/* ✅ הצגת סך המחיר הכולל ליד העגלה */}
              <span style={{ fontSize: '15px', fontWeight: '600' }}>
                ₪{totalPrice.toFixed(2)}
              </span>
            </>
          )}
        </button>

        {/* ✅ כותרת האתר במרכז, קישור לדף הבית */}
        <Link
          to="/"
          style={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)', // ממרכז אופקית יחסית ל-header
            textDecoration: 'none',
            color: darkMode ? '#d4c39f' : '#4a3c31',
            userSelect: 'none',
            whiteSpace: 'nowrap',
            transition: 'color 0.3s',
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: '32px',
              fontWeight: '700',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              textShadow: darkMode
                ? '1px 1px 2px rgba(212,195,159,0.8)'
                : '1px 1px 2px rgba(176,141,87,0.8)',
              transition: 'text-shadow 0.3s',
            }}
          >
            Candle Flame
          </h1>
        </Link>

        {/* ✅ אזור ימני: כפתור מצב כהה ולוגו */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
          }}
        >
          {/* ✅ כפתור החלפת מצב כהה/בהיר */}
          <button
            onClick={toggleDarkMode}
            style={{
              background: darkMode ? '#444' : '#ddd',
              border: 'none',
              borderRadius: '20px',
              padding: '6px 12px',
              cursor: 'pointer',
              color: darkMode ? 'white' : '#333',
              fontWeight: '600',
              fontSize: '14px',
              transition: 'background-color 0.3s ease, color 0.3s ease',
            }}
            aria-label="Toggle dark mode"
          >
            {darkMode ? '🌙 לילה' : '☀️ יום'}
          </button>

          {/* ✅ לוגו שמחזיר לדף הבית בלחיצה */}
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
              color: darkMode ? '#ddd' : 'black',
              transition: 'color 0.3s',
            }}
          >
            <img
              src="/assets/Logo.jpg"   // שימי לב: התמונה צריכה להיות ב-client/public/assets/Logo.jpg
              alt="Candle Flame Logo"
              style={{
                height: '60px',
                borderRadius: '8px',
                filter: darkMode
                  ? 'none'
                  : 'drop-shadow(0 0 2px rgba(176,141,87,0.6))',
                transition: 'filter 0.3s',
              }}
            />
          </Link>
        </div>
      </header>

      {/* ✅ הצגת מגירת העגלה רק כשהמצב cartOpen=true */}
      {cartOpen && <CartSidebar onClose={() => setCartOpen(false)} />}
    </>
  );
}
