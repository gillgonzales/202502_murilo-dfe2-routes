import React from 'react'

function Botao(props) {
  return (
    <div>
        <button onClick={props.onClick} style={{color: 'white', textAlign: 'center', paddingInline: 30, paddingBlock: 0, marginTop: 40, backgroundColor: '#646cff', fontSize: 24}}>
            <p>{props.texto}</p>
        </button>
    </div>
  )
}

export default Botao