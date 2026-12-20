import { Request, Response } from "express";
import { requestListQuerySchema, requestSchema, statusSchema } from "../schemas/request.schema";
import { parseId } from "../utils/params";
import * as requestService from "../services/request.service";

export async function list(req: Request, res: Response) {
  const query = requestListQuerySchema.parse(req.query);
  res.json(await requestService.listRequests(query));
}

export async function getOne(req: Request, res: Response) {
  res.json(await requestService.getRequest(parseId(req.params.id)));
}

export async function create(req: Request, res: Response) {
  const input = requestSchema.parse(req.body);
  res.status(201).json(await requestService.createRequest(input));
}

export async function update(req: Request, res: Response) {
  const id = parseId(req.params.id);
  const input = requestSchema.parse(req.body);
  res.json(await requestService.updateRequest(id, input));
}

export async function remove(req: Request, res: Response) {
  await requestService.deleteRequest(parseId(req.params.id));
  res.status(204).send();
}

export async function changeStatus(req: Request, res: Response) {
  const id = parseId(req.params.id);
  const input = statusSchema.parse(req.body);
  res.json(await requestService.changeStatus(id, input));
}

export async function track(req: Request, res: Response) {
  res.json(await requestService.trackRequest(String(req.params.referenceNumber).trim().toUpperCase()));
}

export async function dashboard(_req: Request, res: Response) {
  res.json(await requestService.getDashboard());
}
