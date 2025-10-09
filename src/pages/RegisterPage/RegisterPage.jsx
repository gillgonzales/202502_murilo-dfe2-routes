import React, { useRef, useState } from 'react';
import Inputs from '../../components/Inputs/Inputs';
import '../LoginPage/LoginPage.css'
import Botao from '../../components/btn/Botao.jsx';

const RegisterPage = () => {

  const [inputUser, setInputUser] = useState('');
  const [inputSenha, setInputSenha] = useState('');
  const [inputEmail, setInputEmail] = useState('');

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

        <Botao texto={'Registrar'}/>
      </div>

    </div>
  );
};

export default RegisterPage;