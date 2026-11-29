import Link from "next/link";
import { ButtonActions } from "@/app/button-actions";
import { listMarcas } from "@/server/marca";

export async function MarcasList() {
  const marcas = await listMarcas();

  return (
    <main className="w-full p-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Marcas</h1>
          <p className="mt-2 text-slate-400">
            Consulte e gerencie as marcas cadastradas.
          </p>
        </div>
        <Link href="/marca/create-marca" className="botao">
          + Cadastrar
        </Link>
      </div>

      <ul className="flex flex-col gap-3">
        {marcas.map((marca) => (
          <li key={marca.id} className="item-lista">
            <div>
              <h2 className="text-lg font-semibold">{marca.nome}</h2>
              <p className="text-sm text-slate-400">
                País: {marca.paisOrigem || "País não informado"}
              </p>
            </div>
            <ButtonActions id={marca.id} tipo="marca" />
          </li>
        ))}
      </ul>
    </main>
  );
}
