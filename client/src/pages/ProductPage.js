import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import './ProductPage.css';

export default function ProductPage() {
  const { id } = useParams(); // שליפת הפרמטר :id מה-URL (לדוגמה /products/123)
  const [product, setProduct] = useState(null); // סטייט למוצר הנוכחי
  const [loading, setLoading] = useState(true); // אינדיקטור טען/לא טען
  const [error, setError] = useState(null); // הודעת שגיאה במקרה של כשל ב-fetch
  const { addToCart } = useContext(CartContext); // פונקציה מהקונטקסט להוספת מוצר לעגלה
  const [confirmation, setConfirmation] = useState(false); // פלג להצגת הודעת "נוסף לעגלה"

  useEffect(() => {
    async function fetchProduct() {
      try {
        // בקשת מוצר בודד מהשרת לפי ה-id מהנתיב
        const res = await fetch(`http://localhost:5000/api/candles/${id}`);
        if (!res.ok) throw new Error('נר לא נמצא'); // טיפול בשגיאה אם הסטטוס אינו תקין
        const data = await res.json(); // המרת התשובה ל-JSON
        setProduct(data); // שמירת המוצר לסטייט
      } catch (err) {
        setError(err.message); // שמירת הודעת השגיאה להצגה למשתמש
      } finally {
        setLoading(false); // בכל מקרה מפסיקים לטעון
      }
    }
    fetchProduct(); // קריאה לפונקציה בעת טעינת הקומפוננטה/שינוי id
  }, [id]); // ריצה מחדש אם ה-id ב-URL השתנה

  const handleAddToCart = () => {
    addToCart(product); // הוספת המוצר לעגלה דרך הקונטקסט
    setConfirmation(true); // הצגת הודעת הצלחה זמנית
    setTimeout(() => setConfirmation(false), 1500); // הסתרת ההודעה אחרי 1.5 שניות
  };

  if (loading) return <p>טוען...</p>; // מצב טעינה
  if (error) return <p>שגיאה: {error}</p>; // מצב שגיאה (למשל מוצר לא נמצא)
  if (!product) return <p>המוצר לא נמצא</p>; // גיבוי אם אין אובייקט מוצר

  return (
    <div className="product-page">
      <h2>{product.name}</h2> {/* כותרת עם שם המוצר */}
      <img
        src={`/assets/${product.image}`}
        alt={product.name}
        className="product-img"
      /> {/* תמונת המוצר מתיקיית assets בצד הקליינט */}
      <p><strong>סוג ריח:</strong> {product.scent}</p> {/* הצגת סוג הריח */}
      <p><strong>מחיר:</strong> ₪{product.price}</p> {/* הצגת המחיר */}
      <p>
        <strong>מרכיבים:</strong>{' '}
        {product.ingredients?.length > 0
          ? product.ingredients.join(', ')
          : 'לא צוינו מרכיבים'}
      </p> {/* אם יש מערך מרכיבים – מציגים מופרד בפסיקים, אחרת הודעת חסר */}

      <button
        onClick={handleAddToCart}
        style={{
          marginTop: '20px',
          padding: '10px 20px',
          cursor: 'pointer',
          fontSize: '16px',
          borderRadius: '4px',
          border: '1px solid #ccc',
          backgroundColor: 'white',
        }}
      >
        הוסף לעגלה 🛒
      </button> {/* כפתור הוספה לעגלה עם סטייל inline פשוט */}

      {confirmation && (
        <p style={{ color: '#555', marginTop: '10px', fontSize: '14px' }}>
          נוסף לעגלה בהצלחה!
        </p>
      )} {/* הודעת פידבק קצרה לאחר הוספה לעגלה */}
    </div>
  );
}
