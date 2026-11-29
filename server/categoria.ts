"use server";

import { getSession } from "../app/auth";
import { prisma } from "../lib/prisma";

export async function listCategorias() {
  const session = await getSession();

  if (session === null) {
    return [];
  }

  const userId = session.user.userId;

  return prisma.categoria.findMany({
    where: { usuarioId: userId },
  });
}

export async function getCategoriaById(id: number) {
  const session = await getSession();

  if (session === null) {
    return null;
  }

  const userId = session.user.userId;

  if (!id) {
    return null;
  }

  return prisma.categoria.findFirst({
    where: { id, usuarioId: userId },
  });
}

async function validarCategoria(
  nome: string,
  descricao: string,
  usuarioId: number,
  id?: number,
) {
  if (nome.trim().length < 3) {
    return {
      sucesso: false,
      mensagem: "O nome precisa ter pelo menos 3 caracteres.",
    };
  }

  if (descricao.trim().length > 50) {
    return {
      sucesso: false,
      mensagem: "A descrição pode ter até 50 caracteres.",
    };
  }

  const repetida = await prisma.categoria.findFirst({
    where: { nome: nome.trim(), usuarioId },
  });

  if (repetida !== null && repetida.id !== id) {
    return { sucesso: false, mensagem: "Essa categoria já existe." };
  }

  return null;
}

export async function createCategoria(nome: string, descricao: string) {
  const session = await getSession();

  if (session === null) {
    return { sucesso: false, mensagem: "Faça login para continuar." };
  }

  const userId = session.user.userId;

  const erro = await validarCategoria(nome, descricao, userId);

  if (erro !== null) {
    return erro;
  }

  await prisma.categoria.create({
    data: {
      nome: nome.trim(),
      descricao: descricao.trim(),
      status: true,
      usuarioId: userId,
    },
  });

  return { sucesso: true, mensagem: "Categoria criada com sucesso!" };
}

export async function editCategoria(
  id: number,
  nome: string,
  descricao: string,
) {
  const session = await getSession();

  if (session === null) {
    return { sucesso: false, mensagem: "Faça login para continuar." };
  }

  const userId = session.user.userId;

  if ((await getCategoriaById(id)) === null) {
    return { sucesso: false, mensagem: "Categoria não encontrada." };
  }

  const erro = await validarCategoria(nome, descricao, userId, id);

  if (erro !== null) {
    return erro;
  }

  await prisma.categoria.update({
    where: { id, usuarioId: userId },
    data: { nome: nome.trim(), descricao: descricao.trim() },
  });

  return { sucesso: true, mensagem: "Categoria atualizada com sucesso!" };
}

export async function deleteCategoria(id: number) {
  const session = await getSession();

  if (session === null) {
    return { sucesso: false, mensagem: "Faça login para continuar." };
  }

  const userId = session.user.userId;

  if ((await getCategoriaById(id)) === null) {
    return { sucesso: false, mensagem: "Categoria não encontrada." };
  }

  const carro = await prisma.carro.findFirst({
    where: { categoriaId: id, usuarioId: userId },
  });

  if (carro !== null) {
    return {
      sucesso: false,
      mensagem: "Não é possível deletar enquanto houver carros associados.",
    };
  }

  await prisma.categoria.delete({
    where: { id, usuarioId: userId },
  });

  return { sucesso: true, mensagem: "Categoria deletada com sucesso!" };
}
