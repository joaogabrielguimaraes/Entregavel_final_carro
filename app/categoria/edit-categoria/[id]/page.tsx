import { notFound, redirect } from "next/navigation";
import { getSession } from "@/app/auth";
import { EditCategoriaForm } from "@/app/categoria/edit-categoria";
import { getCategoriaById } from "@/server/categoria";

type PageProps = {
  params: Promise<{ id: string }>;
};

export const instant = false;

export default async function EditCategoriaPage({ params }: PageProps) {
  if ((await getSession()) === null) {
    redirect("/login");
  }

  const { id } = await params;
  const categoria = await getCategoriaById(Number(id));

  if (categoria === null) {
    notFound();
  }

  return (
    <div className="caixa-formulario">
      <EditCategoriaForm
        id={categoria.id}
        initialNome={categoria.nome}
        initialDescricao={categoria.descricao ?? ""}
      />
    </div>
  );
}
