import { Router } from "express";
import { SubscriptionManagement } from "../application/use-cases/SubscriptionManagement";
import { authMiddleware } from "../interfaces/shared/middleware/authMiddleware";
import { CreateCheckoutSession } from "../application/use-cases/CreateCheckoutSession";
import crypto from "crypto";

const router = Router();

const checkoutUseCase = new CreateCheckoutSession();
const subscriptionManager = new SubscriptionManagement();

router.post("/webhook", async (req, res) => {
  const event = req.body;

  if (
    event.event === "charge.completed" &&
    event.data.status === "successful"
  ) {
    const userId = event.data.meta.userId;
    const plan = event.data.meta.plan;

    await subscriptionManager.upgrade(userId, plan);
  }

  res.status(200).send("OK");
});


// 🔹 Create Checkout Link
router.post("/checkout", authMiddleware, async (req, res) => {
    const { plan } = req.body;
    const user = (req as any).user;
  
    try {
      const paymentLink = await checkoutUseCase.execute(user, plan);
      res.json({ paymentLink });
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  });
  
  
  // 🔹 Flutterwave Webhook
  router.post("/webhook", async (req, res) => {
    const secretHash = process.env.FLW_WEBHOOK_SECRET;
  
    const signature = req.headers["verif-hash"];
  
    if (!signature || signature !== secretHash) {
      return res.status(401).send("Unauthorized");
    }
  
    const event = req.body;
  
    if (
      event.event === "charge.completed" &&
      event.data.status === "successful"
    ) {
      const userId = event.data.meta.userId;
      const plan = event.data.meta.plan;
  
      await subscriptionManager.upgrade(userId, plan);
    }
  
    res.status(200).send("OK");
  });

export default router;
