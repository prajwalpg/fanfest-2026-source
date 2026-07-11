import { NextRequest, NextResponse } from "next/server";
import { db, ensureSchema } from "@/lib/db";

const REQUIRED_STRING_FIELDS = [
  "firstName",
  "lastName",
  "email",
  "country",
  "creatorHandle",
  "contentNiche",
  "followerRange",
  "primaryLink",
  "aboutYourself",
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_RE = /^https?:\/\/.+/i;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validate required string fields
    for (const field of REQUIRED_STRING_FIELDS) {
      const value = body[field];
      if (typeof value !== "string" || value.trim().length === 0) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    // Validate platforms (must be a non-empty array)
    if (
      !Array.isArray(body.platforms) ||
      body.platforms.length === 0 ||
      body.platforms.some((p: unknown) => typeof p !== "string" || !p.trim())
    ) {
      return NextResponse.json(
        { error: "Please select at least one primary platform." },
        { status: 400 }
      );
    }

    // Validate email
    if (!EMAIL_RE.test(body.email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Validate primary link
    if (!URL_RE.test(body.primaryLink)) {
      return NextResponse.json(
        { error: "Primary channel link must be a valid URL (include https://)." },
        { status: 400 }
      );
    }

    // Validate terms agreement
    if (!body.agreeTerms) {
      return NextResponse.json(
        { error: "You must agree to the Terms & Conditions and Creator Code of Conduct." },
        { status: 400 }
      );
    }

    // Normalize platforms & participation arrays
    const platforms = Array.isArray(body.platforms)
      ? body.platforms.join(",")
      : String(body.platforms ?? "");

    const participation = Array.isArray(body.participation)
      ? body.participation.join(",")
      : String(body.participation ?? "");

    // Make sure the table exists (serverless-safe)
    await ensureSchema();

    // Check for duplicate email
    const existing = await db.application.findFirst({
      where: { email: body.email.trim().toLowerCase() },
      select: { id: true },
    });
    if (existing) {
      return NextResponse.json(
        { error: "An application with this email already exists." },
        { status: 409 }
      );
    }

    const application = await db.application.create({
      data: {
        firstName: body.firstName.trim(),
        lastName: body.lastName.trim(),
        email: body.email.trim().toLowerCase(),
        phone: body.phone?.trim() || null,
        country: body.country,
        city: body.city?.trim() || null,
        creatorHandle: body.creatorHandle.trim(),
        contentNiche: body.contentNiche,
        platforms,
        followerRange: body.followerRange,
        viewRange: body.viewRange || null,
        primaryLink: body.primaryLink.trim(),
        otherLinks: body.otherLinks?.trim() || null,
        participation: participation || null,
        aboutYourself: body.aboutYourself.trim(),
        eventExperience: body.eventExperience?.trim() || null,
        referralSource: body.referralSource || null,
        agreeTerms: Boolean(body.agreeTerms),
        consentMedia: Boolean(body.consentMedia),
        optInUpdates: Boolean(body.optInUpdates),
      },
      select: {
        id: true,
        firstName: true,
        creatorHandle: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Application submitted successfully!",
        data: application,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/applications] error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await ensureSchema();
    const applications = await db.application.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        creatorHandle: true,
        contentNiche: true,
        country: true,
        followerRange: true,
        status: true,
        createdAt: true,
      },
      take: 100,
    });
    return NextResponse.json({ data: applications });
  } catch (err) {
    console.error("[GET /api/applications] error:", err);
    return NextResponse.json(
      { error: "Failed to fetch applications." },
      { status: 500 }
    );
  }
}
