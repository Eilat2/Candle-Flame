const mongoose = require('mongoose');  
// מייבאים את mongoose – ספרייה שעוזרת לנו לעבוד מול MongoDB

require('dotenv').config();  
// טוענים את משתני הסביבה מקובץ .env (כדי שנוכל להשתמש ב-MONGO_URI)


// פונקציה אסינכרונית שמתחברת למסד הנתונים
const connectDB = async () => {
  try {
    // מנסה להתחבר ל־MongoDB לפי ה־URI שמוגדר בקובץ .env
    await mongoose.connect(process.env.MONGO_URI);

    console.log('✅ MongoDB connected'); // הודעת הצלחה
  } catch (err) {
    // במקרה של שגיאה – מדפיס הודעה ומסיים את התהליך
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1); // סיום התהליך עם קוד שגיאה
  }
};

module.exports = connectDB;  
// מייצאים את הפונקציה כדי שאפשר יהיה לקרוא לה ב־index.js
