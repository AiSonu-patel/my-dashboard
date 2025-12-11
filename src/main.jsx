import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RecoilRoot } from 'recoil';
import { ProfileProvider } from './context/ProfileContext';
import { ThemeProvider } from './context/ThemeContext.jsx';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RecoilRoot>
      <ProfileProvider>
        <ThemeProvider>
        <App pageBg/>
        </ThemeProvider>
      </ProfileProvider>
    </RecoilRoot>
  </StrictMode>
);
