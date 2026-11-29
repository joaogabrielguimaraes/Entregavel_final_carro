import { notFound, redirect } from "next/navigation";
import { getSession } from "@/app/auth";
import { EditMarcaForm } from "@/app/marca/edit-marca";
import { getMarcaById } from "@/server/marca";

type PageProps = {
  params: Promise<{ id: string }>;
};

export const instant = false;

export default async function EditMarcaPage({ params }: PageProps) {
  if ((await getSession()) === null) {
    redirect("/login");
  }

  const { id } = await params;
  const marca = await getMarcaById(Number(id));

  if (marca === null) {
    notFound();
  }

  return (
    <div className="caixa-formulario">
      <EditMarcaForm
        id={marca.id}
        initialNome={marca.nome}
        initialPaisOrigem={marca.paisOrigem ?? ""}
      />
    </div>
  );
}
