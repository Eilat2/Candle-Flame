import React, { useContext } from 'react';
// ✅ מביאים את הקונטקסט של העגלה כדי לגשת למצב ולפונקציות שלה
import { CartContext } from '../context/CartContext';
// ✅ מאפשר לבצע ניווט מתוכנתי בין דפים (למשל לעבור לצ'קאאוט)
import { useNavigate } from 'react-router-dom';

export default function CartSidebar({ onClose }) {
  // ✅ מוציאים מהקונטקסט את: פריטי העגלה, עדכון כמות, הסרה, וסה"כ מחיר
  const { cartItems, updateQuantity, removeFromCart, totalPrice } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div style={{
      position: 'absolute',           // ✅ ממקם את המגירה יחסית לקונטיינר הקרוב (דורש שלאב־אב יהיה position: relative או שהעמוד כולו יתנהג כראוי)
      top: 0,
      right: 0,
      width: '320px',                 // ✅ רוחב המגירה
      height: '100vh',                // ✅ גובה מלא של חלון הדפדפן
      backgroundColor: 'white',
      boxShadow: '-2px 0 5px rgba(14, 4, 4, 0.3)', // ✅ צל מצד שמאל ליצירת תחושת עומק
      padding: '20px',
      overflowY: 'auto',              // ✅ מאפשר גלילה פנימית אם התוכן ארוך
      zIndex: 1000                    // ✅ מבטיח שהמגירה תהיה מעל שאר האלמנטים
    }}>
      {/* ✅ כפתור סגירה של המגירה */}
      <button onClick={onClose} style={{ marginBottom: '20px' }}>סגור ✖</button>

      {/* ✅ אם העגלה ריקה – מציגים הודעה; אחרת מציגים את הפריטים */}
      {cartItems.length === 0 ? (
        <p>העגלה ריקה</p>  // "העגלה ריקה"
      ) : (
        <>
          {/* ✅ מציגים כל פריט בעגלה */}
          {cartItems.map(item => (
            <div key={item._id} style={{ display: 'flex', marginBottom: '15px', alignItems: 'center' }}>
              {/* ✅ תמונת המוצר */}
              <img
                src={`/assets/${item.image}`}  // ✅ תמונה נטענת מ-public/assets
                alt={item.name}
                style={{ width: '50px', height: '50px', objectFit: 'cover', marginRight: '10px' }}
              />
              <div style={{ flexGrow: 1 }}>
                <h4>{item.name}</h4>

                {/* ✅ שדה כמות – מאפשר לשנות את מספר היחידות לפריט */}
                <div>
                  <input
                    type="number"
                    min="1"                                        // ✅ מונע בחירה של 0/שלילי ב־UI
                    value={item.quantity}
                    onChange={e => 
                      updateQuantity(item._id, parseInt(e.target.value) || 1) // ✅ מוודא שהכמות תמיד מספר >=1
                    }
                    style={{ width: '60px' }}
                  />
                </div>

                {/* ✅ מחיר כולל לפריט (מחיר יחידה * כמות) */}
                <p>סה"כ: ₪{(item.price * item.quantity).toFixed(2)}</p>
              </div>

              {/* ✅ כפתור הסרת פריט מהעגלה */}
              <button
                onClick={() => removeFromCart(item._id)}
                style={{ marginLeft: '10px', cursor: 'pointer' }}
              >
                הסר
              </button>
            </div>
          ))}

          {/* ✅ קו מפריד בין רשימת הפריטים לסיכום */}
          <hr />

          {/* ✅ סיכום סה"כ הזמנה */}
          <h3>סה"כ להזמנה: ₪{totalPrice.toFixed(2)}</h3>

          {/* ✅ כפתור מעבר לצ'קאאוט */}
          <button
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#6F4E37', // ✅ חום "קפה"
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              marginTop: '15px'
            }}
            onClick={() => {
              onClose();               // ✅ סוגר את המגירה
              navigate('/checkout');  // ✅ מנווט לעמוד התשלום
            }}
          >
            בצע הזמנה
          </button>
        </>
      )}
    </div>
  );
}
