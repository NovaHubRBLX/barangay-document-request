import { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma";
import { HttpError } from "../utils/HttpError";
import { ListQuery } from "../schemas/common.schema";
import { DocumentTypeInput } from "../schemas/documentType.schema";

// Prisma gives fee as a Decimal, so we change it to a normal number for the API.
function toResponse<T extends { fee: Prisma.Decimal }>(type: T) {
  return { ...type, fee: Number(type.fee) };
}

async function checkNameIsFree(name: string, ignoreId?: number) {
  const existing = await prisma.documentType.findUnique({ where: { name } });
  if (existing && existing.id !== ignoreId) {
    throw new HttpError(409, "A document type with this name already exists");
  }
}

export async function listDocumentTypes({ search, page, limit }: ListQuery) {
  const where: Prisma.DocumentTypeWhereInput = search
    ? { OR: [{ name: { contains: search } }, { description: { contains: search } }] }
    : {};

  const [rows, total] = await Promise.all([
    prisma.documentType.findMany({
      where,
      orderBy: { name: "asc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.documentType.count({ where }),
  ]);

  return { data: rows.map(toResponse), page, limit, total, totalPages: Math.ceil(total / limit) };
}

export async function getDocumentType(id: number) {
  const type = await prisma.documentType.findUnique({ where: { id } });
  if (!type) throw new HttpError(404, "Document type not found");
  return toResponse(type);
}

export async function createDocumentType(input: DocumentTypeInput) {
  await checkNameIsFree(input.name);
  return toResponse(await prisma.documentType.create({ data: input }));
}

export async function updateDocumentType(id: number, input: DocumentTypeInput) {
  await getDocumentType(id);
  await checkNameIsFree(input.name, id);
  return toResponse(await prisma.documentType.update({ where: { id }, data: input }));
}

export async function deleteDocumentType(id: number) {
  await getDocumentType(id);
  const requestCount = await prisma.documentRequest.count({ where: { documentTypeId: id } });
  if (requestCount > 0) {
    throw new HttpError(400, `Cannot delete this document type. It is used by ${requestCount} request(s).`);
  }
  await prisma.documentType.delete({ where: { id } });
}
