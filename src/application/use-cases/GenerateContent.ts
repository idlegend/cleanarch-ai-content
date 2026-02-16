import { prisma } from "../../infrastructure/database/prisma";
import { generateContent } from "../../interfaces/shared/utils/openai";
import { checkRateLimit } from "../../interfaces/shared/utils/checkRateLimit";

export class GenerateContent {
  async execute(user: any, prompt: string) {

    // 1️⃣ Check plan limit
    const limit = user.plan === "free" ? 5 : 50;
    await checkRateLimit(user.id, limit);

    // 2️⃣ Generate AI content
    const result = await generateContent(prompt);

    // 3️⃣ Save to database
    await prisma.content.create({
      data: {
        userId: user.id,
        prompt,
        result,
      },
    });

    return result;
  }
}
