const mongoose = require('mongoose'); 
// מייבאים את mongoose כדי להגדיר סכמה (schema) וליצור מודל למסד הנתונים

const orderSchema = new mongoose.Schema({
  user: {              // פרטי המשתמש שביצע את ההזמנה
    name: String,      // שם המזמין
    email: String,     // אימייל ליצירת קשר
    phone: String,     // טלפון
    address: String    // כתובת למשלוח
  },
  items: [             // מערך פריטים שנרכשו בהזמנה
    {
      _id: String,           // מזהה המוצר (בד"כ ObjectId או מחרוזת מזהה)
      name: String,          // שם המוצר
      scent: String,         // ריח (אם מדובר בנר)
      price: Number,         // מחיר יחידה
      image: String,         // תמונת המוצר
      ingredients: [String], // רכיבים של המוצר
      quantity: Number       // כמות שהוזמנה מהמוצר
    }
  ],
  shippingMethod: String,   // שיטת משלוח (איסוף עצמי / שליח / דואר וכו')
  shippingCost: Number,     // עלות משלוח
  totalPrice: Number,       // סך כל ההזמנה כולל משלוח
  orderDate: {              // תאריך ביצוע ההזמנה
    type: Date,
    default: Date.now       // ברירת מחדל: הזמן הנוכחי
  }
});

// יוצרים מודל בשם 'Order' (ייצור אוטומטי קולקשן בשם 'orders' במסד הנתונים)
module.exports = mongoose.model('Order', orderSchema);
