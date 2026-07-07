import { useEffect, useState, type ChangeEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";

import type Categoria from "../../../models/Categoria";
import { atualizar, buscar, cadastrar } from "../../../services/Service";

function FormCategoria() {
  const navigate = useNavigate();

  const { id } = useParams<{ id: string }>();

  const [categoria, setCategoria] = useState<Categoria>({
    id: 0,
    nome: "",
    descricao: "",
    produto: null,
  });

  async function buscarCategoriaPorId(id: string) {
    try {
      await buscar(`/categorias/${id}`, setCategoria);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarCategoriaPorId(id);
    }
  }, [id]);

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value,
    });
  }

  async function gerarNovaCategoria(e: ChangeEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      if (id !== undefined) {
        await atualizar("/categorias", categoria, setCategoria);
        alert("Categoria atualizada com sucesso!");
      } else {
        await cadastrar("/categorias", categoria, setCategoria);
        alert("Categoria cadastrada com sucesso!");
      }

      navigate("/categorias");
    } catch (error) {
      alert("Erro ao salvar a categoria.");
      console.log(error);
    }
  }

  return (
    <div className="container flex flex-col items-center justify-center mx-auto">
      <h1 className="text-4xl text-center my-8">
        {id === undefined ? "Cadastrar Categoria" : "Editar Categoria"}
      </h1>

      <form
        className="w-1/2 flex flex-col gap-4"
        onSubmit={gerarNovaCategoria}
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="nome" className="font-bold text-slate-800">Nome da Categoria</label>

          <input
            type="text"
            placeholder="Nome"
            name="nome"
            className="border-2 border-slate-700 rounded p-2 font-bold text-slate-700"
            value={categoria.nome}
            onChange={atualizarEstado}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="descricao" className="font-bold text-slate-800">Descrição</label>

          <input
            type="text"
            placeholder="Descrição"
            name="descricao"
            className="border-2 border-slate-700 rounded p-2 font-bold text-slate-700"
            value={categoria.descricao}
            onChange={atualizarEstado}
          />
        </div>

        <button
          type="submit"
          className="rounded text-white bg-blue-900 hover:bg-blue-700 w-1/2 py-2 mx-auto"
        >
          {id === undefined ? "Cadastrar" : "Atualizar"}
        </button>
      </form>
    </div>
  );
}

export default FormCategoria;