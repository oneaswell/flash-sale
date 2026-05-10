// app/api/asr-token/route.ts
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function POST(request: Request) {
  try {
    const { userId } = await request.json();

    if (!userId) {
      return NextResponse.json(
        { error: "userId is required" },
        { status: 400 }
      );
    }

    const secret = process.env.SPEECH_JWT_SECRET;
    if (!secret) {
      return NextResponse.json(
        { error: "SPEECH_JWT_SECRET not configured" },
        { status: 500 }
      );
    }

    const now = Math.floor(Date.now() / 1000);
    const expiresIn = 3600; // 1 小时

    const payload = {
      sub: userId,
      scope: "speech:stream",
      iat: now,
      exp: now + expiresIn,
    };

    const token = jwt.sign(payload, secret, { algorithm: "HS256" });

    return NextResponse.json({
      token,
      expiresIn,
      scope: "speech:stream",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}