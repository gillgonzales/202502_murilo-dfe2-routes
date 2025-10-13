import React from 'react'
import './googleIcons.css'
import { useParams } from 'react-router-dom';
import usuariosJSON from '../../usuarios.json'
import './PerfilPage.css'
import Inputs from '../../components/Inputs/Inputs';

function PerfilPage() {

    const { usuario } = useParams();

    const usuariosDoStorage = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const todosUsarios = [...usuariosJSON, ...usuariosDoStorage];

    const usuarioAtual = todosUsarios.find((user) => user.usuario === usuario);

  return (
    <>
        <span className='material-icons iconPerfil'>person</span>
        <h1>Detalhes da conta:</h1>

        <Inputs 
        type="perfil"
        titulo1={'Usuário'}
        titulo2={'Senha'}
        titulo3={'Email'}
        inputUser={usuarioAtual.usuario}
        inputSenha={usuarioAtual.senha}
        inputEmail={usuarioAtual.email}
        setInputUser={() => {}}
        setInputSenha={() => {}}
        setInputEmail={() => {}}
        />
    </>
  )
}

export default PerfilPage