import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center gap-6 p-12">
      <h1 className="text-2xl font-bold">Menu</h1>

      <nav className="flex w-full max-w-xs flex-col gap-3 text-center">
        <Link href="/carro" className="botao">
          Carros
        </Link>
        <Link href="/marca" className="botao">
          Marcas
        </Link>
        <Link href="/categoria" className="botao">
          Categorias
        </Link>
      </nav>
    </main>
  );
}
