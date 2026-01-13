const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const orderRoutes = require('./routes/orders');   // מייבאים את הראוטר של ההזמנות
const candleRoutes = require('./routes/candles'); // מייבאים את הראוטר של הנרות

dotenv.config(); 
// טוענים משתני סביבה מהקובץ .env (כמו PORT ו-MONGO_URI)

const app = express(); 
const PORT = process.env.PORT || 3001; 
// קובעים את הפורט שבו השרת יאזין (מוגדר ב-.env או ברירת מחדל 3001)


// 📌 חיבור ל־MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/candle_flame', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ התחברת ל־MongoDB'))
.catch((err) => console.error('❌ שגיאה בחיבור ל־MongoDB:', err));


// 📌 Middleware
app.use(express.json()); 
// מאפשר לשרת לקרוא JSON מהבקשות (body-parser מובנה)

// 📌 ראוטים
app.use('/api/orders', orderRoutes);     // כל מה שיתחיל ב-/api/orders יעבור לראוטר orders.js
app.use('/api/candles', candleRoutes);   // כל מה שיתחיל ב-/api/candles יעבור לראוטר candles.js


// 📌 הפעלת השרת
app.listen(PORT, () => {
  console.log(`🚀 השרת פועל בכתובת: http://localhost:${PORT}`);
});
