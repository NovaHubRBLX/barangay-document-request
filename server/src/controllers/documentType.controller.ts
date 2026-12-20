import { Request, Response } from "express";
import { listQuerySchema } from "../schemas/common.schema";
import { documentTypeSchema } from "../schemas/documentType.schema";
import { parseId } from "../utils/params";
import * as documentTypeService from "../services/documentType.service";

export async function list(req: Request, res: Response) {
  const query = listQuerySchema.parse(req.query);
  res.json(await documentTypeService.listDocumentTypes(query));
}

export async function getOne(req: Request, res: Response) {
  res.json(await documentTypeService.getDocumentType(parseId(req.params.id)));
}

export async function create(req: Request, res: Response) {
  const input = documentTypeSchema.parse(req.body);
  res.status(201).json(await documentTypeService.createDocumentType(input));
}

export async function update(req: Request, res: Response) {
  const id = parseId(req.params.id);
  const input = documentTypeSchema.parse(req.body);
  res.json(await documentTypeService.updateDocumentType(id, input));
}

export async function remove(req: Request, res: Response) {
  await documentTypeService.deleteDocumentType(parseId(req.params.id));
  res.status(204).send();
}
