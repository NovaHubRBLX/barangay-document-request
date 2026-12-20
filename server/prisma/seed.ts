import { PrismaClient, RequestStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Clear old data first (requests first because they depend on the others).
  await prisma.documentRequest.deleteMany();
  await prisma.resident.deleteMany();
  await prisma.documentType.deleteMany();

  const types = await Promise.all(
    [
      { name: "Barangay Clearance", description: "Proof that the resident has no pending issue in the barangay.", fee: 50 },
      { name: "Certificate of Residency", description: "Confirms that the person lives in the barangay.", fee: 30 },
      { name: "Certificate of Indigency", description: "Confirms that the family has a low income. Used for aid.", fee: 0 },
    ].map((data) => prisma.documentType.create({ data }))
  );
  const [clearance, residency, indigency] = types;

  const residents = await Promise.all(
    [
      { firstName: "Maria", lastName: "Santos", birthDate: new Date("1990-03-14"), address: "12 Mabini St., Purok 1", contactNumber: "09171234501" },
      { firstName: "Juan", lastName: "Dela Cruz", birthDate: new Date("1985-07-22"), address: "45 Rizal Ave., Purok 2", contactNumber: "09171234502" },
      { firstName: "Ana", lastName: "Reyes", birthDate: new Date("2001-11-05"), address: "8 Bonifacio St., Purok 3", contactNumber: "09171234503" },
      { firstName: "Pedro", lastName: "Garcia", birthDate: new Date("1972-01-30"), address: "27 Luna St., Purok 1", contactNumber: "09171234504" },
      { firstName: "Liza", lastName: "Mendoza", birthDate: new Date("1995-09-18"), address: "103 Aguinaldo Rd., Purok 4", contactNumber: "09171234505" },
    ].map((data) => prisma.resident.create({ data }))
  );
  const [maria, juan, ana, pedro, liza] = residents;

  // One request in every status.
  const requests: {
    referenceNumber: string;
    residentId: number;
    documentTypeId: number;
    purpose: string;
    status: RequestStatus;
    rejectionReason?: string;
    releasedAt?: Date;
  }[] = [
    { referenceNumber: "BRGY-2026-10001", residentId: maria.id, documentTypeId: clearance.id, purpose: "Job application", status: "PENDING" },
    { referenceNumber: "BRGY-2026-10002", residentId: juan.id, documentTypeId: residency.id, purpose: "Bank account opening", status: "PROCESSING" },
    { referenceNumber: "BRGY-2026-10003", residentId: ana.id, documentTypeId: indigency.id, purpose: "Scholarship application", status: "READY_FOR_PICKUP" },
    { referenceNumber: "BRGY-2026-10004", residentId: pedro.id, documentTypeId: clearance.id, purpose: "Business permit", status: "REJECTED", rejectionReason: "Incomplete address. Please bring a valid ID." },
    { referenceNumber: "BRGY-2026-10005", residentId: liza.id, documentTypeId: residency.id, purpose: "School enrollment", status: "RELEASED", releasedAt: new Date() },
    { referenceNumber: "BRGY-2026-10006", residentId: maria.id, documentTypeId: residency.id, purpose: "Voter registration", status: "RELEASED", releasedAt: new Date() },
  ];

  for (const data of requests) {
    await prisma.documentRequest.create({ data });
  }

  console.log("Seed done: 3 document types, 5 residents, 6 requests");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
