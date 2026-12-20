import { Prisma, RequestStatus } from "@prisma/client";
import { prisma } from "../config/prisma";
import { HttpError } from "../utils/HttpError";
import { generateReferenceNumber } from "../utils/referenceNumber";
import { RequestInput, RequestListQuery, StatusInput } from "../schemas/request.schema";

// Which statuses can each status move to? Empty list = final status.
const allowedMoves: Record<RequestStatus, RequestStatus[]> = {
  PENDING: ["PROCESSING", "REJECTED"],
  PROCESSING: ["READY_FOR_PICKUP"],
  READY_FOR_PICKUP: ["RELEASED"],
  RELEASED: [],
  REJECTED: [],
};

// Also load the resident and document type, and turn the Decimal fee into a number.
const include = { resident: true, documentType: true } satisfies Prisma.DocumentRequestInclude;

type RequestWithRelations = Prisma.DocumentRequestGetPayload<{ include: typeof include }>;

function toResponse(request: RequestWithRelations) {
  return {
    ...request,
    documentType: { ...request.documentType, fee: Number(request.documentType.fee) },
  };
}

// Makes sure the resident and document type really exist
async function checkRelations(input: RequestInput) {
  const resident = await prisma.resident.findUnique({ where: { id: input.residentId } });
  if (!resident) throw new HttpError(400, "Selected resident does not exist");
  const documentType = await prisma.documentType.findUnique({ where: { id: input.documentTypeId } });
  if (!documentType) throw new HttpError(400, "Selected document type does not exist");
}

export async function listRequests({ search, status, page, limit }: RequestListQuery) {
  const where: Prisma.DocumentRequestWhereInput = {};
  if (status) where.status = status;
  if (search) {
    where.OR = [
      { referenceNumber: { contains: search } },
      { purpose: { contains: search } },
      { resident: { firstName: { contains: search } } },
      { resident: { lastName: { contains: search } } },
      { documentType: { name: { contains: search } } },
    ];
  }

  const [rows, total] = await Promise.all([
    prisma.documentRequest.findMany({
      where,
      include,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.documentRequest.count({ where }),
  ]);

  return { data: rows.map(toResponse), page, limit, total, totalPages: Math.ceil(total / limit) };
}

async function findRequest(id: number) {
  const request = await prisma.documentRequest.findUnique({ where: { id }, include });
  if (!request) throw new HttpError(404, "Request not found");
  return request;
}

export async function getRequest(id: number) {
  return toResponse(await findRequest(id));
}

export async function createRequest(input: RequestInput) {
  await checkRelations(input);
  const request = await prisma.documentRequest.create({
    data: { ...input, referenceNumber: generateReferenceNumber() },
    include,
  });
  return toResponse(request);
}

export async function updateRequest(id: number, input: RequestInput) {
  const existing = await findRequest(id);
  if (existing.status !== "PENDING") {
    throw new HttpError(400, "Only PENDING requests can be edited");
  }
  await checkRelations(input);
  const request = await prisma.documentRequest.update({ where: { id }, data: input, include });
  return toResponse(request);
}

export async function deleteRequest(id: number) {
  const existing = await findRequest(id);
  if (existing.status !== "PENDING" && existing.status !== "REJECTED") {
    throw new HttpError(400, "Only PENDING or REJECTED requests can be deleted");
  }
  await prisma.documentRequest.delete({ where: { id } });
}

export async function changeStatus(id: number, { status, rejectionReason }: StatusInput) {
  const existing = await findRequest(id);

  if (!allowedMoves[existing.status].includes(status)) {
    throw new HttpError(400, `Cannot change status from ${existing.status} to ${status}`);
  }

  const data: Prisma.DocumentRequestUpdateInput = { status };
  if (status === "REJECTED") data.rejectionReason = rejectionReason;
  if (status === "RELEASED") data.releasedAt = new Date();

  const request = await prisma.documentRequest.update({ where: { id }, data, include });
  return toResponse(request);
}

// Public tracking: only safe fields, no personal information.
export async function trackRequest(referenceNumber: string) {
  const request = await prisma.documentRequest.findUnique({
    where: { referenceNumber },
    include: { documentType: true },
  });
  if (!request) throw new HttpError(404, "No request found with this reference number");

  return {
    referenceNumber: request.referenceNumber,
    documentType: request.documentType.name,
    status: request.status,
    rejectionReason: request.rejectionReason,
    createdAt: request.createdAt,
    updatedAt: request.updatedAt,
    releasedAt: request.releasedAt,
  };
}

// Counts of requests for each status
export async function getDashboard() {
  const groups = await prisma.documentRequest.groupBy({ by: ["status"], _count: { _all: true } });

  const counts: Record<RequestStatus, number> = {
    PENDING: 0,
    PROCESSING: 0,
    READY_FOR_PICKUP: 0,
    RELEASED: 0,
    REJECTED: 0,
  };
  let total = 0;
  for (const group of groups) {
    counts[group.status] = group._count._all;
    total += group._count._all;
  }
  return { total, ...counts };
}
