"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { createMarca } from "@/server/marca";

export function CreateMarcaForm() {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [paisOrigem, setPaisOrigem] = useState("");

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const resultado = await createMarca(nome, paisOrigem);

    if (resultado.sucesso) {
      toast.success(resultado.mensagem);
      setNome("");
      setPaisOrigem("");
      router.push("/marca");
    } else {
      toast.error(resultado.mensagem);
    }
  }

  return (
    <form className="formulario" onSubmit={onSubmit}>
      <h1 className="titulo-formulario">Cadastrar marca</h1>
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
        Cadastrar
      </button>
    </form>
  );
}
