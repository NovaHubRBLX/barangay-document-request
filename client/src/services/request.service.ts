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
  list: (params: ListParams) =>
    api.get<ListResponse<DocumentRequest>>("/requests", { params }).then((r) => r.data),
  get: (id: number) => api.get<DocumentRequest>(`/requests/${id}`).then((r) => r.data),
  create: (input: RequestInput) =>
    api.post<DocumentRequest>("/requests", input).then((r) => r.data),
  update: (id: number, input: RequestInput) =>
    api.put<DocumentRequest>(`/requests/${id}`, input).then((r) => r.data),
  changeStatus: (id: number, input: StatusInput) =>
    api.patch<DocumentRequest>(`/requests/${id}/status`, input).then((r) => r.data),
  remove: (id: number) => api.delete(`/requests/${id}`),
  track: (referenceNumber: string) =>
    api
      .get<TrackResult>(`/requests/track/${encodeURIComponent(referenceNumber)}`)
      .then((r) => r.data),
  dashboard: () => api.get<DashboardCounts>("/dashboard").then((r) => r.data),
};
