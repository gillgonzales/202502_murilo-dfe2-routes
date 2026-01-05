import React, { useState } from 'react';
import './Inputs.css';

const Inputs = React.forwardRef((
  {
    type = 'todolist', titulo1, titulo2, titulo3,

    // prosp para todolist
    inputTitulo, setInputTitulo, inputTexto, setInputTexto,

    // props para login
    inputUser, setInputUser, inputSenha, setInputSenha,

    //props para register
    inputEmail, setInputEmail

  }, ref) => {

  const [visualizarSenha, setVisualizarSenha] = useState(false);
  
  const toggleVisualizarSenha = () => {
    setVisualizarSenha((estadoAtual) => !estadoAtual);
  }

  if (type === 'login') {
    return (
      <div className='cardInputs'>
        <div>
          <p className='titulo'>{titulo1}</p>
          <input 
            type="text" 
            ref={ref}
            value={inputUser}
            onChange={(e) => setInputUser(e.target.value)}
            placeholder={titulo1}
          />
        </div>
        <div>
          <p className='titulo'>{titulo2}</p>
          <input
            type="password"
            value={inputSenha}
            onChange={(e) => setInputSenha(e.target.value)}
            placeholder={titulo2}
          />
        </div>
      </div>
    );
  }

  if (type === 'register') {
    return (
      <div className='cardInputs'>
        <div>
          <p className='titulo'>{titulo3}</p>
          <input 
            type="text" 
            ref={ref}
            value={inputEmail}
            onChange={(e) => setInputEmail(e.target.value)}
            placeholder={'seuemail@exemplo.com'}
          />
        </div>
        <div>
          <p className='titulo'>{titulo1}</p>
          <input 
            type="text" 
            ref={ref}
            value={inputUser}
            onChange={(e) => setInputUser(e.target.value)}
            placeholder={titulo1}
          />
        </div>
        <div>
          <p className='titulo'>{titulo2}</p>
          <input
            type="password"
            value={inputSenha}
            onChange={(e) => setInputSenha(e.target.value)}
            placeholder={titulo2}
          />
        </div>
      </div>
    );
  }

  if (type === 'perfil') {
    return (
      <div className='cardInputs'>
        <div>
          <p className='titulo'>{titulo3}</p>
          <input 
            type="text" 
            ref={ref}
            value={inputEmail}
            disabled
          />
        </div>
        <div>
          <p className='titulo'>{titulo1}</p>
          <input 
            type="text" 
            value={inputUser}
            disabled
          />
        </div>
        <div>
          <p className='titulo'>{titulo2}</p>
          <input
            type={visualizarSenha ? "text" : "password"}
            value={inputSenha}
            disabled
          />

          <span className='material-icons iconVisuSenha' onClick={toggleVisualizarSenha}>
            {visualizarSenha ? 'visibility' : 'visibility_off'}
            </span>
        </div>
      </div>
    );
  }

  return (
    <div className='cardInputs'>
      <div>
        <p className='titulo'>Título</p>
        <textarea 
          type="text" 
          ref={ref}
          value={inputTitulo}
          onChange={(e) => setInputTitulo(e.target.value)}
        />
      </div>
      <div>
        <p className='titulo'>Texto</p>
        <textarea
          type="text"
          value={inputTexto}
          onChange={(e) => setInputTexto(e.target.value)}
        />
      </div>
    </div>
  );
});

export default Inputs;