import React, { useContext } from 'react';
// ✅ מייבאים React ואת useContext כדי להשתמש בקונטקסט הגלובלי (עגלה)

import { CartContext } from '../context/CartContext';
// ✅ מייבאים את CartContext – שמחזיק את הפונקציות והמידע של העגלה

import { useNavigate } from 'react-router-dom';
// ✅ useNavigate מאפשר לנו לנווט בין דפים (למשל לעבור לעמוד פרטי מוצר)

import './CandleCard.css';
// ✅ מייבאים עיצוב מותאם אישית לכרטיס נר

export default function CandleCard({ candle }) {
  // מוציאים מתוך CartContext את הפונקציה להוספת מוצר לעגלה
  const { addToCart } = useContext(CartContext);

  // יצירת משתנה שמאפשר לנו לנווט בין דפים בתוכנית
  const navigate = useNavigate();

  return (
    <div style={{
      border: '1px solid #ccc',        // מסגרת אפורה בהירה
      borderRadius: '8px',             // פינות מעוגלות
      padding: '10px',                 // רווח פנימי
      textAlign: 'center'              // יישור תוכן למרכז
    }}>
      {/* תמונת הנר – בלחיצה מעבירים לעמוד פרטי הנר */}
      <img
        src={`/assets/${candle.image}`}     // הנתיב לתמונה (מתוך assets)
        alt={candle.name}                   // טקסט חלופי אם התמונה לא נטענת
        style={{
          width: '100%',                    // התמונה ברוחב מלא
          height: '200px',                  // גובה קבוע
          objectFit: 'contain',             // שומר על פרופורציות בלי לחתוך
          cursor: 'pointer'                 // סמן עכבר כמו קישור
        }}
        onClick={() => navigate(`/candle/${candle._id}`)}  
        // בלחיצה – נווט לכתובת /candle/{id} (עמוד פרטי נר)
      />

      {/* שם הנר, ריח ומחיר */}
      <h3>{candle.name}</h3>
      <p>ריח: {candle.scent}</p>
      <p>מחיר: ₪{candle.price}</p>

      {/* כפתור הוספה לעגלה */}
      <button
        className="add-to-cart-home"   // מחלקת CSS לעיצוב
        onClick={() => {
          addToCart(candle);           // מוסיף את הנר לעגלה
          alert('הנר נוסף בהצלחה לעגלה!'); // מציג הודעת אישור
        }}
      >
        הוספה לעגלה
      </button>
    </div>
  );
}
