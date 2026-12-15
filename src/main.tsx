import {createRoot} from 'react-dom/client';
import App from './App.tsx';
// Fuentes propias (sin Google Fonts): solo subsets latin y latin-ext y solo los pesos usados.
import '@fontsource/syne/latin-700.css';
import '@fontsource/syne/latin-800.css';
import '@fontsource/syne/latin-ext-700.css';
import '@fontsource/syne/latin-ext-800.css';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-ext-400.css';
import '@fontsource/dm-sans/latin-ext-500.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import '@fontsource/jetbrains-mono/latin-ext-400.css';
import '@fontsource/jetbrains-mono/latin-ext-500.css';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
