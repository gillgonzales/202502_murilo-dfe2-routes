import React from 'react'
import { Outlet, Link } from 'react-router-dom'
import './Layout.css'

const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado') || []);

function Layout() {
  return (
    <>
        <header className='header'>
            <h1>DFE2 | React ToDoList / Routes</h1>
            <nav>
                <Link to="/">Tarefas</Link>
                <Link to="/login">Login</Link>
                <Link to="/registro">Registro</Link>
                <Link to={`perfil/${usuarioLogado.usuario}`}>Perfil</Link>
            </nav>
        </header>

        <main>
            <Outlet />
        </main>

        <footer>
            <p>Footer geral da página</p>
            <p>Murilo Silveira | DFE2</p>
            <p>TSI | IFSUL Câmpus Pelotas</p>
        </footer>

    </>
  )
}

export default Layout