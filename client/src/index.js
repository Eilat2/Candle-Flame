import React from 'react';
import ReactDOM from 'react-dom/client'; // ✅ API החדש של React 18 ליצירת root
import App from './App';
import { BrowserRouter } from 'react-router-dom';

// ✅ יוצרים "שורש" (Root) של React ומחברים אותו לאלמנט עם id="root" ב-public/index.html
const root = ReactDOM.createRoot(document.getElementById('root'));

// ✅ מרנדרים את כל האפליקציה, עטופה ב-BrowserRouter כדי לאפשר ניתוב (Routes)
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
