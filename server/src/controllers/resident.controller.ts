import { Request, Response } from "express";
import { listQuerySchema } from "../schemas/common.schema";
import { residentSchema } from "../schemas/resident.schema";
import { parseId } from "../utils/params";
import * as residentService from "../services/resident.service";

export async function list(req: Request, res: Response) {
  const query = listQuerySchema.parse(req.query);
  res.json(await residentService.listResidents(query));
}

export async function getOne(req: Request, res: Response) {
  res.json(await residentService.getResident(parseId(req.params.id)));
}

export async function create(req: Request, res: Response) {
  const input = residentSchema.parse(req.body);
  res.status(201).json(await residentService.createResident(input));
}

export async function update(req: Request, res: Response) {
  const id = parseId(req.params.id);
  const input = residentSchema.parse(req.body);
  res.json(await residentService.updateResident(id, input));
}

export async function remove(req: Request, res: Response) {
  await residentService.deleteResident(parseId(req.params.id));
  res.status(204).send();
}
