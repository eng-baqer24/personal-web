import { NextResponse } from "next/server";
import { sendContactEmail, isEmailConfigured } from "@/lib/email";
import { isDatabaseConfigured } from "@/lib/env";
import { getPrismaClient } from "@/lib/prisma";
import { checkRateLimit, getClientIp, hashIp } from "@/lib/rate-limit";
import { contactFormSchema } from "@/lib/validations";

export const runtime = "nodejs";

async function saveToDatabase(
  data: { name: string; email: string; message: string; ipHash: string },
): Promise<boolean> {
  if (!isDatabaseConfigured()) {
    return false;
  }
  try {
    await getPrismaClient().contactMessage.create({ data });
    return true;
  } catch (error) {
    console.error("Failed to save contact message:", error);
    return false;
  }
}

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

    if (!isEmailConfigured() && !isDatabaseConfigured()) {
      return NextResponse.json(
        {
          error:
            "Contact service is not configured. Please set RESEND_API_KEY and CONTACT_TO_EMAIL.",
        },
        { status: 503 },
      );
    }

    const emailResult = await sendContactEmail({ name, email, message });
    const dbSaved = await saveToDatabase({ name, email, message, ipHash });

    if (!emailResult.ok && !dbSaved) {
      return NextResponse.json(
        {
          error:
            emailResult.reason === "email_not_configured"
              ? "Email delivery is not configured yet."
              : "Could not send your message. Please try again later.",
        },
        { status: 500 },
      );
    }

    if (!emailResult.ok && dbSaved) {
      console.warn("Message saved to database but email failed:", emailResult.reason);
    }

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
