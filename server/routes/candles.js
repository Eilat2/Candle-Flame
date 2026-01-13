const express = require('express');
const router = express.Router();
const Candle = require('../models/Candle');
// מייבאים את Express כדי ליצור ראוטר חדש
// ומייבאים את מודל Candle כדי שנוכל לעבוד מול מסד הנתונים (MongoDB)


// GET all candles - בקשה לקבלת כל הנרות
router.get('/', async (req, res) => {
  try {
    console.log('📥 התקבלה בקשה ל־/api/candles');

    const candles = await Candle.find();   // מביא את כל המסמכים מתוך הקולקשן "candles"
    console.log('✅ נמצאו', candles.length, 'נרות');

    res.json(candles); // מחזיר את הנרות כ־JSON ללקוח (React)
  } catch (err) {
    console.error('❌ שגיאה בקריאת הנרות:', err);
    res.status(500).json({ message: err.message }); // במקרה של תקלה
  }
});


// GET candle by ID - בקשה לקבלת נר ספציפי לפי מזהה
router.get('/:id', async (req, res) => {
  try {
    const candle = await Candle.findById(req.params.id); // מחפש במסד לפי ה־id
    if (!candle) {
      return res.status(404).json({ message: 'נר לא נמצא' }); // אם לא נמצא → מחזיר 404
    }
    res.json(candle); // מחזיר את הנר שנמצא
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// POST create a new candle - יצירת נר חדש ושמירתו במסד
router.post('/', async (req, res) => {
  const candle = new Candle({
    name: req.body.name,     // שם הנר
    scent: req.body.scent,   // ריח
    price: req.body.price,   // מחיר
    color: req.body.color    // צבע
  });

  try {
    const newCandle = await candle.save(); // שמירה במסד הנתונים
    res.status(201).json(newCandle);       // מחזירים ללקוח את הנר החדש עם סטטוס 201 = נוצר
  } catch (err) {
    res.status(400).json({ message: err.message }); // במקרה של טעות בבקשה
  }
});

module.exports = router;
// מייצאים את הראוטר כדי שאפשר יהיה להשתמש בו ב־index.js עם app.use('/api/candles', candleRoutes)
