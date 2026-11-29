import Link from "next/link";
import { ButtonActions } from "@/app/button-actions";
import { listCategorias } from "@/server/categoria";

export async function CategoriasList() {
  const categorias = await listCategorias();

  return (
    <main className="w-full p-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Categorias</h1>
          <p className="mt-2 text-slate-400">
            Consulte e gerencie as categorias cadastradas.
          </p>
        </div>
        <Link href="/categoria/create-categoria" className="botao">
          + Cadastrar
        </Link>
      </div>

      <ul className="flex flex-col gap-3">
        {categorias.map((categoria) => (
          <li key={categoria.id} className="item-lista">
            <div>
              <h2 className="text-lg font-semibold">{categoria.nome}</h2>
              <p className="text-sm text-slate-400">
                Descrição: {categoria.descricao || "Descrição não informada"}
              </p>
            </div>
            <ButtonActions id={categoria.id} tipo="categoria" />
          </li>
        ))}
      </ul>
    </main>
  );
}
