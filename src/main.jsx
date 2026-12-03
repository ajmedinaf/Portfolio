import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

const rootElement = document.getElementById('root');
// The build embeds a static hero (data-static-hero). It is already painted, so skip the entrance animation.
const skipIntro = Boolean(rootElement.querySelector('[data-static-hero]'));

createRoot(rootElement).render(
  <StrictMode>
    <App skipIntro={skipIntro} />
  </StrictMode>
);
