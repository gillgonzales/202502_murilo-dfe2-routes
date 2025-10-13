import React, { useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Inputs from '../../components/Inputs/Inputs';
import '../LoginPage/LoginPage.css'
import Botao from '../../components/btn/Botao.jsx';

const RegisterPage = () => {
  const [inputUser, setInputUser] = useState('');
  const [inputSenha, setInputSenha] = useState('');
  const [inputEmail, setInputEmail] = useState('');
  const navigate = useNavigate();

  const registro = () => {
    if(!inputEmail || !inputUser || !inputSenha){
      alert("Preencha todos os campos de registro corretamente.");
      return; }

    const usuariosExistentes = JSON.parse(localStorage.getItem('usuarios') || '[]');
    
    const duplicado = usuariosExistentes.find((user) => user.email == inputEmail || user.usuario == inputUser);
    
    if(duplicado) {
      alert("Email ou usuário já encontrado no nosso banco de dados. Se você já tem uma conta, vá para nossa tela de LOGIN."); 
      return;
    }
      
      const novoUsuario = {
        email: inputEmail,
        usuario: inputUser,
        senha: inputSenha
      }
    

    const usuariosAtualizados = [...usuariosExistentes, novoUsuario]
    localStorage.setItem('usuarios', JSON.stringify(usuariosAtualizados))
    alert('Usuário cadastrado com sucesso!');

    navigate('/login');
  }

  return (
    <div>
      <div className='cardLogin'>
        <h1>REGISTRE-SE</h1>
        <div>
          <Inputs
            type="register"
            inputUser={inputUser}
            setInputUser={setInputUser}
            inputSenha={inputSenha}
            setInputSenha={setInputSenha}
            inputEmail={inputEmail}
            setInputEmail={setInputEmail}
            titulo1={'Usuário'}
            titulo2={'Senha'}
            titulo3={'Email'}
          />
        </div>

        <Botao onClick={registro} texto={'Registrar'}/>
      </div>

    </div>
  );
};

export default RegisterPage;