import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import type Categoria from "../../../models/Categoria";
import { buscar, deletar } from "../../../services/Service";

function DeletarCategoria() {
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

  async function deletarCategoria() {
    try {
      await deletar(`/categorias/${id}`);

      alert("Categoria deletada com sucesso!");

      navigate("/categorias");
    } catch (error) {
      alert("Erro ao deletar a categoria.");
      console.log(error);
    }
  }

  return (
    <div className="container w-1/3 mx-auto">
      <h1 className="text-4xl text-center my-4">
        Deletar Categoria
      </h1>

      <p className="text-center font-semibold mb-4">
        Você tem certeza que deseja excluir a categoria abaixo?
      </p>

      <div className="border rounded-2xl overflow-hidden shadow-md">
        <header className="bg-blue-950 text-white py-2 px-6 text-2xl font-bold">
          Categoria
        </header>

        <div className="p-6">
          <h2 className="text-2xl font-bold">
            {categoria.nome}
          </h2>

          <p className="mt-2">
            {categoria.descricao}
          </p>
        </div>

        <div className="flex">
          <button
            onClick={() => navigate("/categorias")}
            className="w-1/2 bg-gray-500 hover:bg-gray-600 text-white py-2"
          >
            Cancelar
          </button>

          <button
            onClick={deletarCategoria}
            className="w-1/2 bg-red-600 hover:bg-red-700 text-white py-2"
          >
            Deletar
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeletarCategoria;