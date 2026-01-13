import React, { useEffect, useState } from 'react';
import HomePage from './pages/HomePage';
import CheckoutPage from './pages/CheckoutPage';
import ProductPage from './pages/ProductPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import Header from './components/Header';
import { CartProvider } from './context/CartContext';
import { Routes, Route } from 'react-router-dom';

function App() {
  const [theme, setTheme] = useState('light'); 
  // סטייט גלובלי לנושא האתר: 'light' / 'dark'

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light')); 
    // החלפה בין מצב יום/לילה בלחיצה
  };

  useEffect(() => {
    // בכל שינוי של theme – מעדכנים את המחלקה על <body>
    // הערה: זה מוחק את כל המחלקות האחרות על body ומחליף באחת (ראה הערה בהמשך)
    document.body.className = theme === 'light' ? 'light-theme' : 'dark-theme';
  }, [theme]);

  return (
    // עוטפים את כל האפליקציה ב־CartProvider כדי שכל הקומפוננטות
    // יוכלו לגשת לעגלה דרך CartContext
    <CartProvider>
      <div>
        {/* מעבירים ל־Header את המצב הנוכחי ואת הפונקציה שמחליפה מצב */}
        <Header theme={theme} onToggleTheme={toggleTheme} />

        {/* הגדרת הראוטים של האפליקציה */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/candle/:id" element={<ProductPage />} />
          <Route path="/success" element={<OrderSuccessPage />} />
        </Routes>
      </div>
    </CartProvider>
  );
}

export default App;
