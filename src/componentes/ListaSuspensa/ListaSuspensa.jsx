import React from "react";
import './ListaSuspensa.css';

const ListaSuspensa = (props) => {

  const aoSelecionar = (evento) => {
    props.aoAlterado(evento.target.value);
  };

  return (
    <div className="lista-suspensa">
      <label>{props.label}</label>

      <select value={props.valor} onChange={aoSelecionar}>
        {props.itens.map(item => (
          <option key={item}>{item}</option>
        ))}
      </select>
    </div>
  );
};

export default ListaSuspensa;