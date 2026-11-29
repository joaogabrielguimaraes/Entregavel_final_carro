"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { deleteCarro } from "@/server/carro";
import { deleteCategoria } from "@/server/categoria";
import { deleteMarca } from "@/server/marca";

const deletar = {
  carro: deleteCarro,
  marca: deleteMarca,
  categoria: deleteCategoria,
};

type ButtonActionsProps = {
  id: number;
  tipo: keyof typeof deletar;
};

export function ButtonActions({ id, tipo }: ButtonActionsProps) {
  const router = useRouter();

  async function onDelete() {
    if (!window.confirm("Deseja realmente excluir este registro?")) {
      return;
    }

    const resultado = await deletar[tipo](id);

    if (resultado.sucesso) {
      toast.success(resultado.mensagem);
      router.refresh();
    } else {
      toast.error(resultado.mensagem);
    }
  }

  return (
    <div className="flex shrink-0 gap-2">
      <Link href={`/${tipo}/edit-${tipo}/${id}`} className="botao">
        Editar
      </Link>
      <button type="button" className="botao-excluir" onClick={onDelete}>
        Excluir
      </button>
    </div>
  );
}
