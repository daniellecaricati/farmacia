function Home() {
  return (
    <>
      <div className="flex justify-center bg-white">
        <div className="container grid grid-cols-2 text-gray-900">

          <div className="flex flex-col gap-4 items-center justify-center py-4 bg-blue-300">
            <h2 className="rounded text-5xl font-bold">
              Seja Bem-vindo!
            </h2>

            <p className="text-xl">
              Sua saúde começa aqui.
            </p>

            <div className="flex justify-around gap-4">
              <div className="rounded bg-blue-950 text-white px-4 py-2 hover:bg-cyan-800 cursor-pointer">
                Novos Produtos
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="https://img.magnific.com/vetores-premium/ilustracao-em-vetor-de-graficos-coloridos-de-simbolo-de-um-quimico-de-um-sinal-de-farmacia-verde-e-branco_764382-1136.jpg?semt=ais_hybrid&w=740&q=80"
              alt="Farmácia"
              className="w-2/3"
            />
          </div>

        </div>
      </div>
    </>
  );
}

export default Home;