import { Router } from "express";
import { GenresController } from "../controllers/GenresController";

const router = Router();
const controller = new GenresController();

router.get("/", (req, res) => controller.getAll(req, res));
router.get("/:id", (req, res) => controller.getById(req, res));
router.post("/", (req, res) => controller.create(req, res));
router.put("/:id", (req, res) => controller.update(req, res));
router.delete("/:id", (req, res) => controller.delete(req, res));

// Genre's books
router.get("/:id/books", (req, res) => controller.getBooks(req, res));

export default router;
