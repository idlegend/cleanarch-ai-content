import { Router } from "express";
import { authMiddleware } from "../interfaces/shared/middleware/authMiddleware";
import { GenerateContent } from "../application/use-cases/GenerateContent";

const router = Router();
const generateContentUseCase = new GenerateContent();

router.post("/generate", authMiddleware, async (req, res) => {
  const { prompt } = req.body;
  const user = (req as any).user;

  try {
    const result = await generateContentUseCase.execute(user, prompt);
    res.json({ result });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
