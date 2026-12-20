import { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma";
import { HttpError } from "../utils/HttpError";
import { ListQuery } from "../schemas/common.schema";
import { ResidentInput } from "../schemas/resident.schema";

export async function listResidents({ search, page, limit }: ListQuery) {
  const where: Prisma.ResidentWhereInput = search
    ? {
        OR: [
          { firstName: { contains: search } },
          { lastName: { contains: search } },
          { address: { contains: search } },
          { contactNumber: { contains: search } },
        ],
      }
    : {};

  const [data, total] = await Promise.all([
    prisma.resident.findMany({
      where,
      orderBy: { lastName: "asc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.resident.count({ where }),
  ]);

  return { data, page, limit, total, totalPages: Math.ceil(total / limit) };
}

export async function getResident(id: number) {
  const resident = await prisma.resident.findUnique({ where: { id } });
  if (!resident) throw new HttpError(404, "Resident not found");
  return resident;
}

export function createResident(input: ResidentInput) {
  return prisma.resident.create({ data: input });
}

export async function updateResident(id: number, input: ResidentInput) {
  await getResident(id); // throws 404 if missing
  return prisma.resident.update({ where: { id }, data: input });
}

export async function deleteResident(id: number) {
  await getResident(id);
  const requestCount = await prisma.documentRequest.count({ where: { residentId: id } });
  if (requestCount > 0) {
    throw new HttpError(400, `Cannot delete this resident. They still have ${requestCount} request(s).`);
  }
  await prisma.resident.delete({ where: { id } });
}
