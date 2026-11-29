import Link from "next/link";
import { redirect } from "next/navigation";
import { deleteSession, getSession } from "@/app/auth";

async function logoutAction() {
  "use server";

  await deleteSession();
  redirect("/login");
}

export async function UserButton() {
  const session = await getSession();

  if (session === null) {
    return (
      <Link href="/login" className="botao">
        Entrar
      </Link>
    );
  }

  return (
    <form action={logoutAction}>
      <button type="submit" className="botao">
        Sair
      </button>
    </form>
  );
}
