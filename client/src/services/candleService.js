const API_URL = '/api/candles'; 
// כתובת הבסיס ל־API של הנרות בצד השרת
// הערה: זה עובד חלק אם יש proxy ב-client/package.json אל השרת (למשל http://localhost:3001)

export const getCandles = async () => {
  const res = await fetch(API_URL); 
  // שולח בקשת GET לשרת: /api/candles כדי לקבל את כל הנרות

  if (!res.ok) 
    throw new Error('Failed to fetch candles'); 
  // אם השרת החזיר סטטוס שגיאה (לא 2xx) — זורקים שגיאה כדי שהמסך ידע להציג הודעה

  return await res.json(); 
  // ממירים את תשובת השרת ל־JSON ומחזירים את המערך של הנרות
};
