import React from "react";
import "./Produto.css";

const Produto = (props) => {

  const logos = {
    HP: "/imagens/hp.png",
    Dell: "/imagens/dell.png",
    Positivo: "/imagens/positivo.png",
    Asus: "/imagens/asus.png",
    Outros: "/imagens/outros.png"
  };

  return (
    <div className="produto">

      <div className="cabecalho">
        <img src={logos[props.marca]} alt={props.marca} />
      </div>

      <div className="rodape">
        <h4>{props.nome}</h4>
        <h5>R$ {props.preco}</h5>
        <span>{props.estado}</span>
      </div>

    </div>
  );
};

export default Produto;
