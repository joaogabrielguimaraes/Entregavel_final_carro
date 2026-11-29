"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { createCategoria } from "@/server/categoria";

export function CreateCategoriaForm() {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const resultado = await createCategoria(nome, descricao);

    if (resultado.sucesso) {
      toast.success(resultado.mensagem);
      setNome("");
      setDescricao("");
      router.push("/categoria");
    } else {
      toast.error(resultado.mensagem);
    }
  }

  return (
    <form className="formulario" onSubmit={onSubmit}>
      <h1 className="titulo-formulario">Cadastrar categoria</h1>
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
        Cadastrar
      </button>
    </form>
  );
}
