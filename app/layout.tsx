import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ToastContainer } from "react-toastify";
import { UserButton } from "@/app/header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gerenciamento de Veículos",
  description: "Gerencie veículos, marcas e categorias.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body className="flex min-h-screen flex-col">
        <header className="flex items-center justify-between border-b border-slate-700 bg-slate-900 p-4">
          <Link href="/" className="text-xl font-bold">
            Gerenciamento de Veículos
          </Link>
          <Suspense>
            <UserButton />
          </Suspense>
        </header>
        {children}
        <ToastContainer position="bottom-center" theme="dark" />
      </body>
    </html>
  );
}
