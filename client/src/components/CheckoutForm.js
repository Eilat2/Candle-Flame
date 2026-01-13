import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import './CheckoutForm.css';

export default function CheckoutForm({ onOrderSubmit }) {
  // ✅ לוקחים מה־CartContext את פריטי העגלה ואת הפונקציה לניקוי העגלה
  const { cartItems, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  // ✅ סטייט לשדות הטופס
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    shipping: 'free', // ברירת מחדל: איסוף עצמי
  });

  // ✅ סטייט לשגיאות ולולידציה
  const [errors, setErrors] = useState({});

  // ✅ מחשב עלות משלוח לפי בחירת המשתמש
  const getShippingCost = () => {
    switch (form.shipping) {
      case 'home':
        return 25; // משלוח עד הבית
      case 'fast':
        return 20; // משלוח "מהיר" (שימי לב לטקסט שתיארת - כרגע כתוב 14 יום)
      case 'free':
        return 0;  // איסוף עצמי
      default:
        return 0;
    }
  };

  // ✅ סכום ביניים של פריטי העגלה (לפני משלוח)
  const totalItemsPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // ✅ סכום סופי כולל משלוח
  const totalPrice = totalItemsPrice + getShippingCost();

  // ✅ ולידציה לטופס + בדיקה שהעגלה תקינה
  const validateForm = () => {
    let newErrors = {};

    // לא מאפשרים הזמנה עם עגלה ריקה
    if (cartItems.length === 0) {
      newErrors.general = 'לא ניתן לבצע הזמנה על עגלה ריקה';
    }

    // לא מאפשרים פריט עם כמות קטנה מ-1
    const invalidItem = cartItems.find((item) => item.quantity < 1);
    if (invalidItem) {
      newErrors.general = `המוצר "${invalidItem.name}" מכיל כמות קטנה מ-1`;
    }

    // שם מלא חובה
    if (!form.name.trim()) newErrors.name = 'שם מלא הוא שדה חובה';

    // אימייל חובה + בדיקה בסיסית עם Regex
    if (!form.email.trim()) {
      newErrors.email = 'אימייל הוא שדה חובה';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email)) newErrors.email = 'כתובת אימייל לא תקינה';
    }

    // טלפון חובה + 9–10 ספרות
    if (!form.phone.trim()) {
      newErrors.phone = 'טלפון הוא שדה חובה';
    } else {
      const phoneRegex = /^\d{9,10}$/; // ניתן לשפר בהמשך ל־+972 וכו'
      if (!phoneRegex.test(form.phone)) newErrors.phone = 'מספר טלפון לא תקין';
    }

    // כתובת משלוח חובה (גם אם בחר "איסוף עצמי" אפשר להשאיר חובה/לא – לשיקולך)
    if (!form.address.trim()) newErrors.address = 'כתובת משלוח היא שדה חובה';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // מחזיר true אם אין שגיאות
  };

  // ✅ שליחת הטופס (יצירת הזמנה)
  const handleSubmit = async (e) => {
    e.preventDefault();     // מונע ריענון דף ברירת מחדל של טופס
    e.stopPropagation();    // לרוב לא חובה, אבל לא מזיק

    console.log('📤 Sending order request');
    console.log('🛒 Items in cart:', cartItems.length);

    // ולידציה לפני שליחה
    if (!validateForm()) return;

    // אובייקט ההזמנה שנשלח לשרת
    const order = {
      user: {
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
      },
      items: cartItems,                 // כל פריטי העגלה כפי שהם
      shippingMethod: form.shipping,    // סוג המשלוח שנבחר
      shippingCost: getShippingCost(),  // עלות משלוח מחושבת
      totalPrice,                        // סה"כ לתשלום כולל משלוח
      orderDate: new Date().toISOString(), // תאריך הזמנה (אפשר גם לתת ל־DB להוסיף אוטומטית)
    };

    console.log('📦 Order details:', order);

    // ✅ קורא לפונקציית השליחה שההורה מעביר בפרופס (אמורה לעשות POST לשרת)
    const orderId = await onOrderSubmit(order);
    console.log('✅ Order placed successfully');

    // ✅ אם הצליח – מעבירים לדף הצלחה ומנקים עגלה
    if (orderId) {
      navigate('/success', { state: { orderId } });
      setTimeout(() => clearCart(), 500); // ניקוי אחרי ניווט קצר
    }
  };

  // ✅ שינוי שדות הטופס + ניקוי הודעת השגיאה לשדה שהשתנה
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors((prev) => ({
      ...prev,
      [e.target.name]: undefined,
      general: undefined,
    }));
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>פרטי ההזמנה</h3>

      {/* ✅ הודעת שגיאה כללית (עגלה ריקה/כמות לא חוקית וכו') */}
      {errors.general && <div className="error">{errors.general}</div>}

      {/* ✅ שם מלא */}
      <label>שם מלא:</label>
      <input type="text" name="name" value={form.name} onChange={handleChange} />
      {errors.name && <div className="error">{errors.name}</div>}

      {/* ✅ אימייל */}
      <label>אימייל:</label>
      <input type="email" name="email" value={form.email} onChange={handleChange} />
      {errors.email && <div className="error">{errors.email}</div>}

      {/* ✅ טלפון */}
      <label>טלפון:</label>
      <input type="text" name="phone" value={form.phone} onChange={handleChange} />
      {errors.phone && <div className="error">{errors.phone}</div>}

      {/* ✅ כתובת */}
      <label>כתובת משלוח:</label>
      <input type="text" name="address" value={form.address} onChange={handleChange} />
      {errors.address && <div className="error">{errors.address}</div>}

      {/* ✅ בחירת שיטת משלוח */}
      <label>בחר שיטת משלוח:</label>
      <div>
        <label>
          <input
            type="radio"
            name="shipping"
            value="home"
            checked={form.shipping === 'home'}
            onChange={handleChange}
          />
          משלוח עד הבית תוך 3 ימים (25 ₪)
        </label>
        <label>
          <input
            type="radio"
            name="shipping"
            value="fast"
            checked={form.shipping === 'fast'}
            onChange={handleChange}
          />
          משלוח תוך 14 יום (20 ₪)
        </label>
        <label>
          <input
            type="radio"
            name="shipping"
            value="free"
            checked={form.shipping === 'free'}
            onChange={handleChange}
          />
          איסוף עצמי - חינם
        </label>
      </div>

      {/* ✅ הצגת הסכום הסופי לתשלום */}
      <h4>סה״כ לתשלום כולל משלוח: {totalPrice.toFixed(2)} ₪</h4>

      {/* ✅ כפתור שליחה */}
      <button type="submit">בצע הזמנה</button>
    </form>
  );
}
