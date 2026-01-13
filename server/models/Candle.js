const mongoose = require('mongoose'); 
// מייבאים את mongoose – ספרייה שעוזרת לנו לעבוד עם MongoDB בצורה נוחה דרך "סכמות" ומודלים

const candleSchema = new mongoose.Schema({
  name: String,           // שם הנר (לדוגמה: "נר לבנדר")
  scent: String,          // ריח הנר (לדוגמה: "וניל", "לבנדר")
  price: Number,          // מחיר הנר (מספר)
  color: String,          // צבע הנר (לדוגמה: "לבן", "ורוד")
  image: String,          // כתובת/URL של תמונה (כדי להציג באתר)
  ingredients: [String]   // מערך מחרוזות עם רכיבים (לדוגמה ["שעווה טבעית", "שמנים אתריים"])
});

// מייצאים את המודל שנקרא 'Candle' – זה בעצם אובייקט שמייצג את הקולקשן "candles" במסד הנתונים
module.exports = mongoose.model('Candle', candleSchema);
