import React from "react";
import Produto from "../Produto/Produto";
import "./Area.css";

const Area = (props) => {

  return (
    props.produtos.length > 0 && (
      <section className="area" style={{ backgroundColor: props.corSecundaria }}>

        <h3 style={{ borderColor: props.corPrimaria }}>
          {props.nome}
        </h3>

        <div className="produtos">
          {props.produtos.map((prod, index) => (
            <Produto
              key={index}
              nome={prod.nome}
              preco={prod.preco}
              marca={prod.marca}
              estado={prod.estado}
            />
          ))}
        </div>

      </section>
    )
  );
};

export default Area;