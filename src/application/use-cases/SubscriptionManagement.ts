import { prisma } from "../../infrastructure/database/prisma";

export class SubscriptionManagement {

  async upgrade(userId: string, plan: string) {

    const now = new Date();
    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + 1);

    await prisma.subscription.upsert({
      where: { userId },
      update: {
        plan,
        status: "active",
        startDate: now,
        endDate,
      },
      create: {
        userId,
        plan,
        status: "active",
        startDate: now,
        endDate,
      },
    });

    await prisma.user.update({
      where: { id: userId },
      data: { plan },
    });

    return { success: true };
  }

  async expire(userId: string) {
    await prisma.subscription.update({
      where: { userId },
      data: { status: "expired" },
    });

    await prisma.user.update({
      where: { id: userId },
      data: { plan: "free" },
    });
  }
}
