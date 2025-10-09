import React, { useRef, useState } from 'react';
import Inputs from '../../components/Inputs/Inputs';
import './LoginPage.css'
import Botao from '../../components/btn/Botao.jsx';

const LoginPage = () => {
  const [inputUser, setInputUser] = useState('');
  const [inputSenha, setInputSenha] = useState('');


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

        <Botao texto={'Entrar'}/>
      </div>

    </div>
  );
};

export default LoginPage;