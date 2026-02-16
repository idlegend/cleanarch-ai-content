import { Router } from "express";
import authRoutes from "./auth.routes";
import contentRoutes from "./content.routes";
import paymentRoutes from "./payment.routes";

const router = Router();

router.use("/api", authRoutes);
router.use("/api/content", contentRoutes);
router.use("/api/payment", paymentRoutes);

export default router;
