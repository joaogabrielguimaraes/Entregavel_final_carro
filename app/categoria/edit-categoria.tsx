"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { deleteCategoria, editCategoria } from "@/server/categoria";

type EditCategoriaFormProps = {
  id: number;
  initialNome: string;
  initialDescricao: string;
};

export function EditCategoriaForm({
  id,
  initialNome,
  initialDescricao,
}: EditCategoriaFormProps) {
  const router = useRouter();
  const [nome, setNome] = useState(initialNome);
  const [descricao, setDescricao] = useState(initialDescricao);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const resultado = await editCategoria(id, nome, descricao);

    if (resultado.sucesso) {
      toast.success(resultado.mensagem);
      router.push("/categoria");
    } else {
      toast.error(resultado.mensagem);
    }
  }

  async function onDelete() {
    if (!window.confirm("Deseja realmente excluir este registro?")) {
      return;
    }

    const resultado = await deleteCategoria(id);

    if (resultado.sucesso) {
      toast.success(resultado.mensagem);
      router.push("/categoria");
    } else {
      toast.error(resultado.mensagem);
    }
  }

  return (
    <form className="formulario" onSubmit={onSubmit}>
      <h1 className="titulo-formulario">Editar categoria</h1>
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
        Descrição
        <input
          className="campo"
          type="text"
          value={descricao}
          onChange={(event) => setDescricao(event.target.value)}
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
