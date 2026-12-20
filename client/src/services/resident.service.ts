import { api } from "./api";
import type { ListParams, ListResponse, Resident, ResidentInput } from "../types";

export const residentService = {
  list: (params: ListParams) => api.get<ListResponse<Resident>>("/residents", params),
  create: (input: ResidentInput) => api.post<Resident>("/residents", input),
  update: (id: number, input: ResidentInput) => api.put<Resident>(`/residents/${id}`, input),
  remove: (id: number) => api.delete(`/residents/${id}`),
};
