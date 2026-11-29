"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { createUser } from "@/app/auth";

export default function CriarContaPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (password !== confirmPassword) {
      toast.error("As senhas são diferentes.");
      return;
    }

    const resultado = await createUser(username, password);

    if (resultado.success) {
      toast.success(resultado.message);
      setUsername("");
      setPassword("");
      setConfirmPassword("");
      router.push("/login");
    } else {
      toast.error(resultado.message);
    }
  }

  return (
    <div className="caixa-formulario">
      <form className="formulario" onSubmit={onSubmit}>
        <h1 className="titulo-formulario">Criar sua conta</h1>
        <input
          className="campo"
          type="text"
          placeholder="Nome de usuário"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />
        <input
          className="campo"
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <input
          className="campo"
          type="password"
          placeholder="Confirmar senha"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
        />
        <button className="botao" type="submit">
          Cadastrar
        </button>
        <Link href="/login" className="text-center underline">
          Já tenho conta
        </Link>
      </form>
    </div>
  );
}
