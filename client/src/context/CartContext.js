import React, { createContext, useState, useEffect } from 'react';

// יוצרים קונטקסט לעגלה – מאפשר לשתף מצב/פונקציות בין קומפוננטות בלי להעביר props
export const CartContext = createContext();

// קומפוננטת Provider שעוטפת את האפליקציה ונותנת גישה לעגלה לכל הילדים
export function CartProvider({ children }) {
  // 1) אתחול העגלה מה-localStorage (אם יש), אחרת מערך ריק
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cart'); // קורא מהדפדפן
    return savedCart ? JSON.parse(savedCart) : [];   // ממיר ממחרוזת לאובייקט
  });

  // 2) כל שינוי ב-cartItems נשמר חזרה ל-localStorage כדי לשמר בין רענונים
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // הוספת מוצר לעגלה
  const addToCart = (candle) => {
    setCartItems(prev => {
      const exist = prev.find(item => item._id === candle._id); // בודק אם קיים כבר

      // אם קיים – מגדיל כמות ב-1
      if (exist) {
        return prev.map(item =>
          item._id === candle._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // אם לא – מוסיף מוצר חדש עם quantity=1
        return [...prev, { ...candle, quantity: 1 }];
      }
    });
  };

  // עדכון כמות לפריט מסוים
  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return; // מונע כמות קטנה מ-1

    setCartItems(prev =>
      prev.map(item =>
        item._id === id ? { ...item, quantity } : item
      )
    );
  };

  // הסרת פריט מהעגלה
  const removeFromCart = (id) => {
    setCartItems(prev =>
      prev.filter(item => item._id !== id)
    );
  };

  // ניקוי כל העגלה
  const clearCart = () => setCartItems([]);

  // חישוב סך כל הפריטים (כמויות)
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // חישוב סך כל המחירים (מחיר*כמות)
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // מספקים את הנתונים והפונקציות לכל העץ שמתחת ל-Provider
  return (
    <CartContext.Provider value={{
      cartItems,       // רשימת הפריטים בעגלה
      addToCart,       // הוספת פריט/הגדלת כמות
      updateQuantity,  // שינוי כמות
      removeFromCart,  // הסרה
      clearCart,       // ניקוי העגלה
      totalItems,      // סה"כ יחידות
      totalPrice       // סה"כ מחיר
    }}>
      {children}
    </CartContext.Provider>
  );
}
