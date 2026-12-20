import { api } from "./api";
import type { DocumentType, DocumentTypeInput, ListParams, ListResponse } from "../types";

export const documentTypeService = {
  list: (params: ListParams) => api.get<ListResponse<DocumentType>>("/document-types", params),
  create: (input: DocumentTypeInput) => api.post<DocumentType>("/document-types", input),
  update: (id: number, input: DocumentTypeInput) =>
    api.put<DocumentType>(`/document-types/${id}`, input),
  remove: (id: number) => api.delete(`/document-types/${id}`),
};
