import { api } from "./api";
import type {
  DashboardCounts,
  DocumentRequest,
  ListParams,
  ListResponse,
  RequestInput,
  StatusInput,
  TrackResult,
} from "../types";

export const requestService = {
  list: (params: ListParams) => api.get<ListResponse<DocumentRequest>>("/requests", params),
  get: (id: number) => api.get<DocumentRequest>(`/requests/${id}`),
  create: (input: RequestInput) => api.post<DocumentRequest>("/requests", input),
  update: (id: number, input: RequestInput) => api.put<DocumentRequest>(`/requests/${id}`, input),
  changeStatus: (id: number, input: StatusInput) =>
    api.patch<DocumentRequest>(`/requests/${id}/status`, input),
  remove: (id: number) => api.delete(`/requests/${id}`),
  track: (referenceNumber: string) =>
    api.get<TrackResult>(`/requests/track/${encodeURIComponent(referenceNumber)}`),
  dashboard: () => api.get<DashboardCounts>("/dashboard"),
};
