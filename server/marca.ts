"use server";

import { getSession } from "../app/auth";
import { prisma } from "../lib/prisma";

export async function listMarcas() {
  const session = await getSession();

  if (session === null) {
    return [];
  }

  const userId = session.user.userId;

  return prisma.marca.findMany({
    where: { usuarioId: userId },
  });
}

export async function getMarcaById(id: number) {
  const session = await getSession();

  if (session === null) {
    return null;
  }

  const userId = session.user.userId;

  if (!id) {
    return null;
  }

  return prisma.marca.findFirst({
    where: { id, usuarioId: userId },
  });
}

async function validarMarca(nome: string, usuarioId: number, id?: number) {
  if (nome.trim().length < 3) {
    return {
      sucesso: false,
      mensagem: "O nome precisa ter pelo menos 3 caracteres.",
    };
  }

  const repetida = await prisma.marca.findFirst({
    where: { nome: nome.trim(), usuarioId },
  });

  if (repetida !== null && repetida.id !== id) {
    return { sucesso: false, mensagem: "Essa marca já existe." };
  }

  return null;
}

export async function createMarca(nome: string, paisOrigem: string) {
  const session = await getSession();

  if (session === null) {
    return { sucesso: false, mensagem: "Faça login para continuar." };
  }

  const userId = session.user.userId;

  const erro = await validarMarca(nome, userId);

  if (erro !== null) {
    return erro;
  }

  await prisma.marca.create({
    data: {
      nome: nome.trim(),
      paisOrigem: paisOrigem.trim(),
      status: true,
      usuarioId: userId,
    },
  });

  return { sucesso: true, mensagem: "Marca criada com sucesso!" };
}

export async function editMarca(id: number, nome: string, paisOrigem: string) {
  const session = await getSession();

  if (session === null) {
    return { sucesso: false, mensagem: "Faça login para continuar." };
  }

  const userId = session.user.userId;

  if ((await getMarcaById(id)) === null) {
    return { sucesso: false, mensagem: "Marca não encontrada." };
  }

  const erro = await validarMarca(nome, userId, id);

  if (erro !== null) {
    return erro;
  }

  await prisma.marca.update({
    where: { id, usuarioId: userId },
    data: { nome: nome.trim(), paisOrigem: paisOrigem.trim() },
  });

  return { sucesso: true, mensagem: "Marca atualizada com sucesso!" };
}

export async function deleteMarca(id: number) {
  const session = await getSession();

  if (session === null) {
    return { sucesso: false, mensagem: "Faça login para continuar." };
  }

  const userId = session.user.userId;

  if ((await getMarcaById(id)) === null) {
    return { sucesso: false, mensagem: "Marca não encontrada." };
  }

  const carro = await prisma.carro.findFirst({
    where: { marcaId: id, usuarioId: userId },
  });

  if (carro !== null) {
    return {
      sucesso: false,
      mensagem: "Não é possível deletar enquanto houver carros associados.",
    };
  }

  await prisma.marca.delete({
    where: { id, usuarioId: userId },
  });

  return { sucesso: true, mensagem: "Marca deletada com sucesso!" };
}
