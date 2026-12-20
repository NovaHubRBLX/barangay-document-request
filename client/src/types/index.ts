// Types that match the JSON the server returns.

export type RequestStatus =
  | "PENDING"
  | "PROCESSING"
  | "READY_FOR_PICKUP"
  | "RELEASED"
  | "REJECTED";

export const ALL_STATUSES: RequestStatus[] = [
  "PENDING",
  "PROCESSING",
  "READY_FOR_PICKUP",
  "RELEASED",
  "REJECTED",
];

// Which statuses a request can move to next (same rules as the server).
export const NEXT_STATUSES: Record<RequestStatus, RequestStatus[]> = {
  PENDING: ["PROCESSING", "REJECTED"],
  PROCESSING: ["READY_FOR_PICKUP"],
  READY_FOR_PICKUP: ["RELEASED"],
  RELEASED: [],
  REJECTED: [],
};

export interface Resident {
  id: number;
  firstName: string;
  lastName: string;
  birthDate: string;
  address: string;
  contactNumber: string;
  createdAt: string;
  updatedAt: string;
}

export interface ResidentInput {
  firstName: string;
  lastName: string;
  birthDate: string;
  address: string;
  contactNumber: string;
}

export interface DocumentType {
  id: number;
  name: string;
  description: string;
  fee: number;
  createdAt: string;
  updatedAt: string;
}

export interface DocumentTypeInput {
  name: string;
  description: string;
  fee: number;
}

export interface DocumentRequest {
  id: number;
  referenceNumber: string;
  residentId: number;
  documentTypeId: number;
  purpose: string;
  status: RequestStatus;
  rejectionReason: string | null;
  releasedAt: string | null;
  createdAt: string;
  updatedAt: string;
  resident: Resident;
  documentType: DocumentType;
}

export interface RequestInput {
  residentId: number;
  documentTypeId: number;
  purpose: string;
}

export interface StatusInput {
  status: RequestStatus;
  rejectionReason?: string;
}

export interface TrackResult {
  referenceNumber: string;
  documentType: string;
  status: RequestStatus;
  rejectionReason: string | null;
  createdAt: string;
  updatedAt: string;
  releasedAt: string | null;
}

export type DashboardCounts = { total: number } & Record<RequestStatus, number>;

export interface ListResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ListParams {
  search?: string;
  page?: number;
  limit?: number;
  status?: RequestStatus | "";
}
