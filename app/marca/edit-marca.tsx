"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { deleteMarca, editMarca } from "@/server/marca";

type EditMarcaFormProps = {
  id: number;
  initialNome: string;
  initialPaisOrigem: string;
};

export function EditMarcaForm({
  id,
  initialNome,
  initialPaisOrigem,
}: EditMarcaFormProps) {
  const router = useRouter();
  const [nome, setNome] = useState(initialNome);
  const [paisOrigem, setPaisOrigem] = useState(initialPaisOrigem);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const resultado = await editMarca(id, nome, paisOrigem);

    if (resultado.sucesso) {
      toast.success(resultado.mensagem);
      router.push("/marca");
    } else {
      toast.error(resultado.mensagem);
    }
  }

  async function onDelete() {
    if (!window.confirm("Deseja realmente excluir este registro?")) {
      return;
    }

    const resultado = await deleteMarca(id);

    if (resultado.sucesso) {
      toast.success(resultado.mensagem);
      router.push("/marca");
    } else {
      toast.error(resultado.mensagem);
    }
  }

  return (
    <form className="formulario" onSubmit={onSubmit}>
      <h1 className="titulo-formulario">Editar marca</h1>
      <label className="flex flex-col gap-1">
        Nome
        <input
          className="campo"
          type="text"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
        />
      </label>
      <label className="flex flex-col gap-1">
        País de origem
        <input
          className="campo"
          type="text"
          value={paisOrigem}
          onChange={(event) => setPaisOrigem(event.target.value)}
        />
      </label>
      <button className="botao" type="submit">
        Salvar
      </button>
      <button className="botao-excluir" type="button" onClick={onDelete}>
        Deletar
      </button>
    </form>
  );
}
