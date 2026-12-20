import { api } from "./api";
import type { DocumentType, DocumentTypeInput, ListParams, ListResponse } from "../types";

export const documentTypeService = {
  list: (params: ListParams) =>
    api.get<ListResponse<DocumentType>>("/document-types", { params }).then((r) => r.data),
  create: (input: DocumentTypeInput) =>
    api.post<DocumentType>("/document-types", input).then((r) => r.data),
  update: (id: number, input: DocumentTypeInput) =>
    api.put<DocumentType>(`/document-types/${id}`, input).then((r) => r.data),
  remove: (id: number) => api.delete(`/document-types/${id}`),
};
