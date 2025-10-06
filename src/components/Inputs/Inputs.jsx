import React, { useRef } from 'react'
import './inputs.css'

const Inputs = React.forwardRef(({ inputTitulo, setInputTitulo, inputTexto, setInputTexto }, ref) => {
  return (
    <>
    <div className='cardInputs'>

    <div>
        <p className='titulo'>Título</p>
        <textarea 
        type="text" 
        ref={ref}
        value={inputTitulo}
        onChange={(e) => setInputTitulo(e.target.value)}/>
      </div>

      <div>
        <p className='titulo'>Texto</p>
        <textarea
        type="text"
        value={inputTexto}
        onChange={(e) => setInputTexto(e.target.value)}/>
      </div>

      </div>
      </>
  );
});

export default Inputs