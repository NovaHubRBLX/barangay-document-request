import { api } from "./api";
import type { ListParams, ListResponse, Resident, ResidentInput } from "../types";

export const residentService = {
  list: (params: ListParams) =>
    api.get<ListResponse<Resident>>("/residents", { params }).then((r) => r.data),
  create: (input: ResidentInput) =>
    api.post<Resident>("/residents", input).then((r) => r.data),
  update: (id: number, input: ResidentInput) =>
    api.put<Resident>(`/residents/${id}`, input).then((r) => r.data),
  remove: (id: number) => api.delete(`/residents/${id}`),
};
