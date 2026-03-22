import React, { useState } from "react";
import Banner from "./componentes/Banner/Banner";
import Formulario from "./componentes/Formulario/Formulario";
import Area from "./componentes/Area/Area";

function App() {

  const categorias = [
    { nome: 'Computadores', corPrimaria: '#60a5fa', corSecundaria: '#dbeafe' },
    { nome: 'Acessórios', corPrimaria: '#34d399', corSecundaria: '#d1fae5' },
    { nome: 'Impressoras', corPrimaria: '#fbbf24', corSecundaria: '#fef3c7' },
    { nome: 'Games', corPrimaria: '#f87171', corSecundaria: '#fee2e2' },
    { nome: 'Gadgets', corPrimaria: '#a78bfa', corSecundaria: '#ede9fe' }
  ];

  const nomesCategorias = categorias.map(cat => cat.nome);

  const [listaProdutos, setListaProdutos] = useState([]);

  const novoProduto = (produto) => {
    setListaProdutos([...listaProdutos, produto]);
  };

  return (
    <div>
      <Banner />

      <Formulario
        categorias={nomesCategorias}
        aoCadastrar={produto => novoProduto(produto)}
      />

      {categorias.map(cat => (
        <Area
          key={cat.nome}
          nome={cat.nome}
          corPrimaria={cat.corPrimaria}
          corSecundaria={cat.corSecundaria}
          produtos={listaProdutos.filter(p => p.categoria === cat.nome)}
        />
      ))}
    </div>
  );
}

export default App;
