import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './i18n'
import App from './App'
import { FavoritesProvider } from './context/FavoritesContext'
import { LocationProvider } from './context/LocationContext'
import { PreferencesProvider } from './context/PreferencesContext'
import { ToastProvider } from './context/ToastContext'
import { CafeDataProvider } from './context/CafeDataContext'
import { WebsiteConfigProvider } from './context/WebsiteConfigContext'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <PreferencesProvider>
      <ToastProvider>
        <CafeDataProvider>
          <WebsiteConfigProvider>
            <LocationProvider>
              <FavoritesProvider>
                <App />
              </FavoritesProvider>
            </LocationProvider>
          </WebsiteConfigProvider>
        </CafeDataProvider>
      </ToastProvider>
      </PreferencesProvider>
    </BrowserRouter>
  </StrictMode>,
)
