import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import CafeDetailsPage from './pages/CafeDetailsPage'
import ExplorePage from './pages/ExplorePage'
import FavoritesPage from './pages/FavoritesPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import AdminLayout from './components/admin/AdminLayout'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminCafesPage from './pages/admin/AdminCafesPage'
import AdminCafeFormPage from './pages/admin/AdminCafeFormPage'
import AdminEditorPage from './pages/admin/AdminEditorPage'
import AdminSettingsPage from './pages/admin/AdminSettingsPage'

export default function App() {
  return (
    <Routes>
      {import.meta.env.DEV && <Route path="admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboardPage />} />
        <Route path="cafes" element={<AdminCafesPage />} />
        <Route path="cafes/new" element={<AdminCafeFormPage />} />
        <Route path="cafes/:id/edit" element={<AdminCafeFormPage />} />
        <Route path="editor" element={<AdminEditorPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>}
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="explore" element={<ExplorePage />} />
        <Route path="cafes/:id" element={<CafeDetailsPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
