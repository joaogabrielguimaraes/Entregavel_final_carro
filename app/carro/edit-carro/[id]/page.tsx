import { notFound, redirect } from "next/navigation";
import { getSession } from "@/app/auth";
import { EditCarroForm } from "@/app/carro/edit-carro";
import { getCarroById } from "@/server/carro";
import { listCategorias } from "@/server/categoria";
import { listMarcas } from "@/server/marca";

type PageProps = {
  params: Promise<{ id: string }>;
};

export const instant = false;

export default async function EditCarroPage({ params }: PageProps) {
  if ((await getSession()) === null) {
    redirect("/login");
  }

  const { id } = await params;
  const carro = await getCarroById(Number(id));

  if (carro === null) {
    notFound();
  }

  const marcas = await listMarcas();
  const categorias = await listCategorias();

  return (
    <div className="caixa-formulario">
      <EditCarroForm
        id={carro.id}
        initialModelo={carro.modelo}
        initialAno={carro.ano}
        initialCor={carro.cor ?? ""}
        initialMarcaId={carro.marcaId}
        initialCategoriaId={carro.categoriaId}
        marcas={marcas}
        categorias={categorias}
      />
    </div>
  );
}
