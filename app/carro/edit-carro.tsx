"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { deleteCarro, editCarro } from "@/server/carro";

type Opcoes = {
  marcas: { id: number; nome: string }[];
  categorias: { id: number; nome: string }[];
};

type EditCarroFormProps = {
  id: number;
  initialModelo: string;
  initialAno: number;
  initialCor: string;
  initialMarcaId: number;
  initialCategoriaId: number;
} & Opcoes;

export function EditCarroForm({
  id,
  initialModelo,
  initialAno,
  initialCor,
  initialMarcaId,
  initialCategoriaId,
  marcas,
  categorias,
}: EditCarroFormProps) {
  const router = useRouter();
  const [modelo, setModelo] = useState(initialModelo);
  const [ano, setAno] = useState(initialAno);
  const [cor, setCor] = useState(initialCor);
  const [marcaId, setMarcaId] = useState(initialMarcaId);
  const [categoriaId, setCategoriaId] = useState(initialCategoriaId);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const resultado = await editCarro(
      id,
      modelo,
      ano,
      cor,
      marcaId,
      categoriaId,
    );

    if (resultado.sucesso) {
      toast.success(resultado.mensagem);
      router.push("/carro");
    } else {
      toast.error(resultado.mensagem);
    }
  }

  async function onDelete() {
    if (!window.confirm("Deseja realmente excluir este registro?")) {
      return;
    }

    const resultado = await deleteCarro(id);

    if (resultado.sucesso) {
      toast.success(resultado.mensagem);
      router.push("/carro");
    } else {
      toast.error(resultado.mensagem);
    }
  }

  return (
    <form className="formulario" onSubmit={onSubmit}>
      <h1 className="titulo-formulario">Editar carro</h1>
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
        Salvar
      </button>
      <button className="botao-excluir" type="button" onClick={onDelete}>
        Deletar
      </button>
    </form>
  );
}
