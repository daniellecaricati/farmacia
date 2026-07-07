import type Categoria from "../../../models/Categoria";
import { Link } from "react-router-dom";

interface CardCategoriaProps {
  categoria: Categoria;
}

function CardCategoria({ categoria }: CardCategoriaProps) {
  return (
    <div className="border flex flex-col rounded-2xl overflow-hidden justify-between shadow-md">
      <header className="py-2 px-6 bg-blue-950 text-white font-bold text-2xl">
        Categoria
      </header>

      <div className="p-6">
        <p className="text-xl font-semibold">{categoria.nome}</p>
        <p className="mt-2 text-gray-600">{categoria.descricao}</p>
      </div>

      <div className="flex">
        <Link
          to={`/editarCategoria/${categoria.id}`}
          className="w-full text-center bg-blue-500 hover:bg-blue-950 text-white py-2"
        >
          Editar
        </Link>

        <Link
          to={`/deletarCategoria/${categoria.id}`}
          className="w-full text-center bg-red-600 hover:bg-red-700 text-white py-2"
        >
          Deletar
        </Link>
      </div>
    </div>
  );
}

export default CardCategoria;