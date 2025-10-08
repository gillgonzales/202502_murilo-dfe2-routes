import { Routes, Route } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout/Layout'
import ToDoListPage from './pages/ToDoListPage/ToDoListPage'
import SobrePage from './pages/SobrePage/SobrePage'
import AjudaPage from './pages/AjudaPage/AjudaPage'

function App() {
  return (
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<ToDoListPage />} />
      <Route path="sobre" element={<SobrePage />} />
      <Route path="ajuda" element={<AjudaPage />} />

      <Route path="*" element={<h2>Página não encontrada!</h2>} />
    </Route>
  </Routes>
  )
}

export default App
