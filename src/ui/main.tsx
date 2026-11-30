import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.tsx';

const rootElement = document.getElementById('root');
if (rootElement === null) {
  throw new Error('У index.html немає елемента з id="root"');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
