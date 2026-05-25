import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/env";
import { getPrismaClient } from "@/lib/prisma";
import { checkRateLimit, getClientIp, hashIp } from "@/lib/rate-limit";
import { contactFormSchema } from "@/lib/validations";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form data. Please check your inputs." },
        { status: 400 },
      );
    }

    const { name, email, message, website } = parsed.data;

    if (website && website.length > 0) {
      return NextResponse.json({ message: "Your message has been sent successfully!" });
    }

    const secret = process.env.RATE_LIMIT_SECRET ?? "dev-only-change-me-please";
    const ip = getClientIp(request);
    const ipHash = hashIp(ip, secret);
    const rate = checkRateLimit(ipHash);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many requests. Please try again in ${rate.retryAfter ?? 3600} seconds.`,
        },
        { status: 429 },
      );
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        {
          error:
            "Contact service is not configured yet. Please set DATABASE_URL in your environment.",
        },
        { status: 503 },
      );
    }

    await getPrismaClient().contactMessage.create({
      data: { name, email, message, ipHash },
    });

    return NextResponse.json({
      message: "Your message has been sent successfully!",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 },
    );
  }
}
