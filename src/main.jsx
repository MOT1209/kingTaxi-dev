// src/main.jsx — entry point. StrictMode is intentionally omitted so the WebGL scene boots once.
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import './taxi.css';

createRoot(document.getElementById('root')).render(<App />);
