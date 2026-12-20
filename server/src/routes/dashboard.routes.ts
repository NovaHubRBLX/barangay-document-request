import { Router } from "express";
import * as controller from "../controllers/request.controller";

const router = Router();

router.get("/", controller.dashboard);

export default router;
