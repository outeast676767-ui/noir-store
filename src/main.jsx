import React from 'react';
import ReactDOM from 'react-dom/client'
import App from './App.jsx';
import './style.css';
const redirect = sessionStorage.getItem("redirect");

if (redirect) {
    sessionStorage.removeItem("redirect");
    window.history.replaceState(null, "", "/noir-store/" + redirect);
}
ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
