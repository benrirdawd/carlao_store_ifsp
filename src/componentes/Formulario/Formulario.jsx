import React, { useState } from "react";
import './Formulario.css';
import CampoTexto from "../CampoTexto/CampoTexto";
import ListaSuspensa from "../ListaSuspensa/ListaSuspensa";
import Botao from "../Botao/Botao";

const Formulario = (props) => {

  const marcas = ['HP', 'Dell', 'Positivo', 'Asus', 'Outros'];

  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [categoria, setCategoria] = useState(props.categorias[0]);
  const [marca, setMarca] = useState(marcas[0]);
  const [estado, setEstado] = useState('Novo');

  const aoSalvar = (e) => {
    e.preventDefault();

    props.aoCadastrar({
      nome,
      preco,
      categoria,
      marca,
      estado
    });

    setNome('');
    setPreco('');
  };

  return (
    <section className="formulario">
      <form onSubmit={aoSalvar}>

        <h2>Dados do Produto</h2>

        <ListaSuspensa
          label="Seção"
          itens={props.categorias}
          valor={categoria}
          aoAlterado={setCategoria}
        />

        <ListaSuspensa
          label="Marca"
          itens={marcas}
          valor={marca}
          aoAlterado={setMarca}
        />

        <CampoTexto
          label="Nome"
          placeholder="Digite o nome do produto"
          valor={nome}
          aoAlterado={setNome}
        />

        <CampoTexto
          label="Preço"
          placeholder="Digite o preço do produto"
          valor={preco}
          aoAlterado={setPreco}
        />

        <div className="radio">
          <label>
            <input type="radio" value="Novo" checked={estado === "Novo"} onChange={e => setEstado(e.target.value)} />
            Novo
          </label>

          <label>
            <input type="radio" value="Usado" checked={estado === "Usado"} onChange={e => setEstado(e.target.value)} />
            Usado
          </label>
        </div>

        <Botao>Inserir Produto</Botao>

      </form>
    </section>
  );
};

export default Formulario;