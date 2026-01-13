import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './OrderSuccessPage.css';

export default function OrderSuccessPage() {
  const location = useLocation(); // הוק של React Router – מחזיר מידע על הניווט הנוכחי (כולל state)
  const navigate = useNavigate(); // הוק שמאפשר לבצע ניווט מתוכנה (redirect)

  const orderId = location.state?.orderId; // מנסה להביא את מזהה ההזמנה מתוך ה־state שהועבר בניווט

  if (!orderId) { // אם אין מזהה הזמנה (נכנסו ישירות לעמוד או בלי state תקין)
    return (
      <div className="success-container">
        <h2>אין הזמנה להצגה</h2> {/* הודעה שאין מה להציג */}
        <p>נראה שהגעת לעמוד הזה בטעות.</p> {/* הסבר קצר */}
        <button onClick={() => navigate('/')}>חזרה לעמוד הבית</button> {/* כפתור חזרה לעמוד הבית */}
      </div>
    );
  }

  return (
     <div className="success-container">
      <h2>הזמנתך התקבלה בהצלחה! 🎉</h2> {/* הודעת הצלחה חגיגית */}
      <p className="order-id">
        מספר הזמנה: <strong>{orderId}</strong>
      </p> {/* מציג את מספר ההזמנה שהגיע מה־state */}
      <h3 className="thanks">תודה שקנית אצלנו 😊</h3> {/* הודעת תודה ללקוח */}

      <button className="back-button" onClick={() => navigate('/')}>
        🏠 חזרה לעמוד הבית {/* כפתור שמחזיר את המשתמש לדף הראשי */}
      </button>
    </div>
  );
}
