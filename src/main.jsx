import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.jsx';
import {listenForPresses} from './sound.js';
import '@fontsource-variable/cinzel/wght.css';
import '@fontsource-variable/gelasio/wght.css';
import '@fontsource-variable/gelasio/wght-italic.css';
import './styles/global.css';

listenForPresses();
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
