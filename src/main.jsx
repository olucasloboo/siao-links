import { createRoot } from 'react-dom/client';
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/fraunces/opsz-italic.css';
import '@fontsource-variable/parkinsans/index.css';
import './estilo.css';
import App from './App.jsx';

createRoot(document.getElementById('raiz')).render(<App />);
