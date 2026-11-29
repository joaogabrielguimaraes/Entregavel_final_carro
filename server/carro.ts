"use server";

import { getSession } from "../app/auth";
import { prisma } from "../lib/prisma";

export async function listCarros() {
  const session = await getSession();

  if (session === null) {
    return [];
  }

  const userId = session.user.userId;

  return prisma.carro.findMany({
    where: { usuarioId: userId },
    include: { marca: true, categoria: true },
  });
}

export async function getCarroById(id: number) {
  const session = await getSession();

  if (session === null) {
    return null;
  }

  const userId = session.user.userId;

  if (!id) {
    return null;
  }

  return prisma.carro.findFirst({
    where: { id, usuarioId: userId },
  });
}

async function validarCarro(
  modelo: string,
  ano: number,
  marcaId: number,
  categoriaId: number,
  usuarioId: number,
) {
  if (modelo.trim().length <= 2) {
    return {
      sucesso: false,
      mensagem: "O modelo precisa ter mais de 3 caracteres.",
    };
  }

  if (ano < 1900 || ano > 2027) {
    return {
      sucesso: false,
      mensagem: "O ano precisa estar entre 1900 e 2027.",
    };
  }

  const marca = await prisma.marca.findFirst({
    where: { id: marcaId, usuarioId },
  });

  if (marca === null) {
    return { sucesso: false, mensagem: "Selecione uma marca." };
  }

  const categoria = await prisma.categoria.findFirst({
    where: { id: categoriaId, usuarioId },
  });

  if (categoria === null) {
    return { sucesso: false, mensagem: "Selecione uma categoria." };
  }

  return null;
}

export async function createCarro(
  modelo: string,
  ano: number,
  cor: string,
  marcaId: number,
  categoriaId: number,
) {
  const session = await getSession();

  if (session === null) {
    return { sucesso: false, mensagem: "Faça login para continuar." };
  }

  const userId = session.user.userId;

  const erro = await validarCarro(modelo, ano, marcaId, categoriaId, userId);

  if (erro !== null) {
    return erro;
  }

  await prisma.carro.create({
    data: {
      modelo: modelo.trim(),
      ano,
      cor: cor.trim(),
      status: true,
      marcaId,
      categoriaId,
      usuarioId: userId,
    },
  });

  return { sucesso: true, mensagem: "Carro criado com sucesso!" };
}

export async function editCarro(
  id: number,
  modelo: string,
  ano: number,
  cor: string,
  marcaId: number,
  categoriaId: number,
) {
  const session = await getSession();

  if (session === null) {
    return { sucesso: false, mensagem: "Faça login para continuar." };
  }

  const userId = session.user.userId;

  if ((await getCarroById(id)) === null) {
    return { sucesso: false, mensagem: "Carro não encontrado." };
  }

  const erro = await validarCarro(modelo, ano, marcaId, categoriaId, userId);

  if (erro !== null) {
    return erro;
  }

  await prisma.carro.update({
    where: { id, usuarioId: userId },
    data: {
      modelo: modelo.trim(),
      ano,
      cor: cor.trim(),
      marcaId,
      categoriaId,
    },
  });

  return { sucesso: true, mensagem: "Carro atualizado com sucesso!" };
}

export async function deleteCarro(id: number) {
  const session = await getSession();

  if (session === null) {
    return { sucesso: false, mensagem: "Faça login para continuar." };
  }

  const userId = session.user.userId;

  if ((await getCarroById(id)) === null) {
    return { sucesso: false, mensagem: "Carro não encontrado." };
  }

  await prisma.carro.delete({
    where: { id, usuarioId: userId },
  });

  return { sucesso: true, mensagem: "Carro deletado com sucesso!" };
}
