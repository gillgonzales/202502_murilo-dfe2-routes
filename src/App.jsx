import { Routes, Route } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout/Layout'
import ToDoListPage from './pages/ToDoListPage/ToDoListPage'
import LoginPage from './pages/LoginPage/LoginPage'
import RegisterPage from './pages/RegisterPage/RegisterPage'
import PerfilPage from './pages/PerfilPage/PerfilPage'

import { useParams } from 'react-router-dom'

function App() {
  return (
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<ToDoListPage />} />
      <Route path="login" element={<LoginPage />} />
      <Route path="registro" element={<RegisterPage />} />
      <Route path="perfil/:usuario" element={<PerfilPage />} />

      <Route path="*" element={<h2>Página não encontrada!</h2>} />
    </Route>
  </Routes>
  )
}

export default App
