"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { createCarro } from "@/server/carro";

type Opcoes = {
  marcas: { id: number; nome: string }[];
  categorias: { id: number; nome: string }[];
};

export function CreateCarroForm({ marcas, categorias }: Opcoes) {
  const router = useRouter();
  const [modelo, setModelo] = useState("");
  const [ano, setAno] = useState(0);
  const [cor, setCor] = useState("");
  const [marcaId, setMarcaId] = useState(0);
  const [categoriaId, setCategoriaId] = useState(0);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const resultado = await createCarro(modelo, ano, cor, marcaId, categoriaId);

    if (resultado.sucesso) {
      toast.success(resultado.mensagem);
      setModelo("");
      setAno(0);
      setCor("");
      setMarcaId(0);
      setCategoriaId(0);
      router.push("/carro");
    } else {
      toast.error(resultado.mensagem);
    }
  }

  return (
    <form className="formulario" onSubmit={onSubmit}>
      <h1 className="titulo-formulario">Cadastrar carro</h1>
      <label className="flex flex-col gap-1">
        Modelo
        <input
          className="campo"
          type="text"
          value={modelo}
          onChange={(event) => setModelo(event.target.value)}
        />
      </label>
      <label className="flex flex-col gap-1">
        Ano
        <input
          className="campo"
          type="number"
          value={ano || ""}
          onChange={(event) => setAno(Number(event.target.value))}
        />
      </label>
      <label className="flex flex-col gap-1">
        Cor
        <input
          className="campo"
          type="text"
          value={cor}
          onChange={(event) => setCor(event.target.value)}
        />
      </label>
      <label className="flex flex-col gap-1">
        Marca
        <select
          className="campo"
          value={marcaId}
          onChange={(event) => setMarcaId(Number(event.target.value))}
        >
          <option value={0}>Selecione uma marca</option>
          {marcas.map((marca) => (
            <option key={marca.id} value={marca.id}>
              {marca.nome}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1">
        Categoria
        <select
          className="campo"
          value={categoriaId}
          onChange={(event) => setCategoriaId(Number(event.target.value))}
        >
          <option value={0}>Selecione uma categoria</option>
          {categorias.map((categoria) => (
            <option key={categoria.id} value={categoria.id}>
              {categoria.nome}
            </option>
          ))}
        </select>
      </label>
      <button className="botao" type="submit">
        Cadastrar
      </button>
    </form>
  );
}
