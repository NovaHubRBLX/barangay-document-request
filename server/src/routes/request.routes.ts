import { Router } from "express";
import * as controller from "../controllers/request.controller";

const router = Router();

// "track" must come before "/:id" so it is not read as an id
router.get("/track/:referenceNumber", controller.track);

router.get("/", controller.list);
router.get("/:id", controller.getOne);
router.post("/", controller.create);
router.put("/:id", controller.update);
router.patch("/:id/status", controller.changeStatus);
router.delete("/:id", controller.remove);

export default router;
