const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
// מייבאים את express כדי ליצור ראוטר
// מייבאים את מודל Order כדי לשמור/לקרוא הזמנות מתוך MongoDB


// יצירת הזמנה חדשה (POST /api/orders)
router.post('/', async (req, res) => {
  console.log('📥 התקבלה בקשת POST להזמנה חדשה');
  console.log('📦 תוכן ההזמנה שהתקבלה מה-Frontend:', req.body);

  try {
    // יוצרים אובייקט חדש מהמודל Order לפי מה שהגיע מהקליינט (React)
    const order = new Order(req.body);

    // שומרים את ההזמנה למסד הנתונים
    const savedOrder = await order.save();

    console.log('✅ ההזמנה נשמרה במונגו:', savedOrder);

    // מחזירים תשובה ללקוח עם הודעת הצלחה + ה־ID של ההזמנה
    res.status(201).json({ 
      message: 'ההזמנה נשמרה בהצלחה', 
      Objectid: savedOrder._id 
    });
  } catch (err) {
    console.error('❌ שגיאה בשמירת הזמנה:', err);

    // במקרה של שגיאה, מחזירים ללקוח תשובת 500 + פרטי השגיאה
    res.status(500).json({ 
      message: 'שגיאה בשמירת ההזמנה', 
      error: err.message 
    });
  }
});

module.exports = router;
// מייצאים את הראוטר כדי שנוכל לחבר אותו ב־index.js תחת app.use('/api/orders', orderRoutes)
