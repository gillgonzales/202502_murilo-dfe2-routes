import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Inputs from '../../components/Inputs/Inputs';
import './LoginPage.css'
import Botao from '../../components/btn/Botao.jsx';
import usuariosJSON from '../../usuarios.json'

const LoginPage = () => {
  const [inputUser, setInputUser] = useState('');
  const [inputSenha, setInputSenha] = useState('');
  const navigate = useNavigate();

  const login = () => {
    const usuariosDoStorage = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const todosOsUsuarios = [...usuariosJSON, ...usuariosDoStorage];

    const usuarioEncontrado = todosOsUsuarios.find((user) => 
    user.usuario == inputUser && user.senha == inputSenha)

    if(usuarioEncontrado) {
      alert(`Você fez login com SUCESSO! Bem-vindo, ${usuarioEncontrado.usuario}!`);
      localStorage.setItem('usuarioLogado', JSON.stringify(usuarioEncontrado))
      navigate('/');
      
    } else {
        alert("Usuário ou senha inválido.")
        return; }
  };


  return (
    <div>
      <div className='cardLogin'>
        <h1>LOGIN</h1>
        <div>
          <Inputs
            type="login"
            inputUser={inputUser}
            setInputUser={setInputUser}
            inputSenha={inputSenha}
            setInputSenha={setInputSenha}
            titulo1={'Usuário'}
            titulo2={'Senha'}
          />
        </div>

        <Botao onClick={login} texto={'Entrar'}/>
      </div>

    </div>
  );
};

export default LoginPage;