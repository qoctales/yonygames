import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { AuthProvider } from './services/authContext.tsx';
import { I18nProvider } from './i18n/i18nContext.tsx';
import { testConnection } from './services/firebase.ts';
import './index.css';

void testConnection();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </I18nProvider>
  </StrictMode>,
);
