import Link from "next/link";
import { ButtonActions } from "@/app/button-actions";
import { listCarros } from "@/server/carro";

export async function CarrosList() {
  const carros = await listCarros();

  return (
    <main className="w-full p-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Carros</h1>
          <p className="mt-2 text-slate-400">
            Consulte e gerencie os carros cadastrados.
          </p>
        </div>
        <Link href="/carro/create-carro" className="botao">
          + Cadastrar
        </Link>
      </div>

      <ul className="flex flex-col gap-3">
        {carros.map((carro) => (
          <li key={carro.id} className="item-lista">
            <div>
              <h2 className="text-lg font-semibold">{carro.modelo}</h2>
              <p className="text-sm text-slate-400">Ano: {carro.ano}</p>
              <p className="text-sm text-slate-400">Cor: {carro.cor}</p>
              <p className="text-sm text-slate-400">
                Marca: {carro.marca.nome}
              </p>
              <p className="text-sm text-slate-400">
                Categoria: {carro.categoria.nome}
              </p>
            </div>
            <ButtonActions id={carro.id} tipo="carro" />
          </li>
        ))}
      </ul>
    </main>
  );
}
