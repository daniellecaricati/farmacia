import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div className="w-full bg-blue-950 text-white py-4">

      <div className="container mx-auto flex gap-10 justify-between items-center">

        <Link to="/" className="text-3xl font-bold">
          Farmácia
        </Link>

        <div className="flex gap-10 text-lg">

          <Link to="/home" className="hover:text-cyan-300">
            Home
          </Link>

          <Link to="/categorias" className="hover:text-cyan-300">
            Categorias
          </Link>

          <Link to="/cadastrarCategoria" className="hover:text-cyan-300">
            Nova Categoria
          </Link>
        </div>

      </div>

    </div>
  );
}

export default Navbar;