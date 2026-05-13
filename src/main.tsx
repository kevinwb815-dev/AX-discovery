import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { AdminProvider } from './contexts/AdminContext.tsx';
import { ContentProvider } from './contexts/ContentContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AdminProvider>
      <ContentProvider>
        <App />
      </ContentProvider>
    </AdminProvider>
  </StrictMode>,
);

