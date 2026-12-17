import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/poppins/300.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import { applyTheme } from './theme/tokens';
import { loadBrandFonts } from './theme/fonts';
import './styles/base.css';
import './styles/sections.css';
import './styles/mockups.css';
import './styles/case.css';
import './styles/v2.css';
import './styles/v3.css';
import './styles/v4.css';
import App from './App';

applyTheme();
loadBrandFonts();
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
