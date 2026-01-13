import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import CheckoutForm from '../components/CheckoutForm';
import axios from 'axios'; // 📦 לקוח HTTP לביצוע בקשות לשרת
import './CheckoutPage.css';

export default function CheckoutPage() {
  // ✅ משיכת פריטי העגלה מה-Context הגלובלי (כדי להציג סיכום לפני התשלום)
  const { cartItems } = useContext(CartContext);

  // ✅ פונקציה שתועבר לטופס ותבצע שליחת הזמנה לשרת
  const handleOrderSubmit = async (orderData) => {
    try {
      // שולחים את ההזמנה לשרת ב-POST אל /api/orders
      const response = await axios.post('/api/orders', orderData);

      // מנסים להוציא את מזהה ההזמנה מתשובת השרת (Objectid לפי הראוטר שלך)
      const newOrderId = response.data.Objectid?.toString();

      // מחזירים את ה-ID לטופס (שם עושים ניווט לעמוד הצלחה)
      return newOrderId;
    } catch (error) {
      // במקרה של תקלה ברשת/שרת – מדפיסים ללוג ומציגים הודעה
      console.error('❌ Error submitting order:', error);
      alert('There was an error submitting your order. Please try again later.');
      return null;
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Checkout</h2>

      {/* ✅ אם העגלה ריקה – מציגים הודעה במקום הטופס */}
      {cartItems.length === 0 ? (
        <p>The cart is empty. Go back to the homepage to choose products.</p>
      ) : (
        <>
          {/* ✅ סיכום הפריטים בעגלה לפני תשלום */}
          <ul className="cart-list">
            {cartItems.map((item) => (
              <li key={item._id} className="cart-item">
                <img
                  src={`/assets/${item.image.replace('.jpeg', '.jpg')}`} // המרת סיומת אם צריך (.jpeg -> .jpg)
                  alt={item.name}
                />
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <p>
                    {item.quantity} × ₪{item.price.toFixed(2)}
                  </p>
                </div>
                <div className="cart-item-price">
                  ₪{(item.price * item.quantity).toFixed(2)}
                </div>
              </li>
            ))}
          </ul>

          {/* ✅ רינדור טופס הצ׳קאאוט + העברת פונקציית השליחה לשרת */}
          <CheckoutForm onOrderSubmit={handleOrderSubmit} />
        </>
      )}
    </div>
  );
}
