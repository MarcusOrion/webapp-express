import express from "express";
import upload from "../middlewares/upload.js";
import {
  destroy,
  index,
  show,
  store,
  update,
} from "../controllers/videogamesController.js";
import { checkJwt, isOwner, optionalJwt } from "../middlewares/auth.js";

const router = express.Router();
// INDEX - Lista dei giochi (READ)
router.get("/", optionalJwt, index);
// SHOW - Dettaglio di un videogioco specifico (READ)
router.get("/:id", show);
// STORE - Creazione di un nuovo elemento (CREATE)
router.post("/", checkJwt, isOwner, upload.single("image"), store);
// UPDATE - Modifica di un elemento già esistente (UPDATE)
router.patch("/:id", checkJwt, isOwner, upload.single("image"), update);
// DESTROY - Eliminazione di un elemento specifico (DELETE)
router.delete("/:id", checkJwt, isOwner, destroy);
export default router;
