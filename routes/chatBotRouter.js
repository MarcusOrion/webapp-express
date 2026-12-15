import express from "express";
import { askAI } from "../services/chatService.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const reply = await askAI(req.body.messages);
    res.json({ reply /*:reply*/ });
  } catch (error) {
    res.status(500).json({
      error: "Errore nella chiamata AI",
    });
  }
});

export default router;
