import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { FavoritesProvider } from './context/FavoritesContext'
import { LocationProvider } from './context/LocationContext'
import { ToastProvider } from './context/ToastContext'
import { CafeDataProvider } from './context/CafeDataContext'
import { WebsiteConfigProvider } from './context/WebsiteConfigContext'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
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
    </BrowserRouter>
  </StrictMode>,
)
