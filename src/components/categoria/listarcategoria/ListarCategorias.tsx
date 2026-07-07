import { useEffect, useState } from "react";
import type Categoria from "../../../models/Categoria";
import { buscar } from "../../../services/Service";
import CardCategoria from "../cardcategoria/CardCategoria";
import { Link } from "react-router-dom";

function ListarCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  async function buscarCategorias() {
    try {
      await buscar("/categorias", setCategorias);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    buscarCategorias();
  }, []);

  return (
    <>
      <div className="flex justify-center w-full my-4">
        <div className="container flex flex-col">
          <h1 className="text-4xl text-center my-8">
            Lista de Categorias
          </h1>

          <Link to="/cadastrarCategoria" className="self-center bg-green-600 hover:bg-green-700 
            text-white font-semibold px-6 py-3 rounded mb-8">
                Nova Categoria
            </Link>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categorias.map((categoria) => (
              <CardCategoria
                key={categoria.id}
                categoria={categoria}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default ListarCategorias;