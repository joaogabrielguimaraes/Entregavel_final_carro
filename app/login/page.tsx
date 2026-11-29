"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { login } from "@/app/auth";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const resultado = await login(username, password);

    if (resultado.success) {
      toast.success(resultado.message);
      setUsername("");
      setPassword("");
      router.push("/");
    } else {
      toast.error(resultado.message);
    }
  }

  return (
    <div className="caixa-formulario">
      <form className="formulario" onSubmit={onSubmit}>
        <h1 className="titulo-formulario">Entrar na sua conta</h1>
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
        <button className="botao" type="submit">
          Entrar
        </button>
        <Link href="/criar-conta" className="text-center underline">
          Criar conta
        </Link>
      </form>
    </div>
  );
}
