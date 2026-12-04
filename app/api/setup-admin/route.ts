import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";

export async function GET() {
  try {
    await connectDB();
    const email = process.env.ADMIN_EMAIL?.trim();
    const password = process.env.ADMIN_PASSWORD?.trim();

    if (!email || !password) {
      return NextResponse.json({ error: "ADMIN_EMAIL or ADMIN_PASSWORD missing" }, { status: 400 });
    }

    // Better Auth-এর নিজস্ব সিস্টেমে ইউজার তৈরি করা
    const res = await auth.api.signUpEmail({
      body: {
        email,
        password,
        name: "Shimlat Jahan Sonia",
      },
    });

    // Mongoose User মডেলেও role: "admin" নিশ্চিত করা
    await User.findOneAndUpdate(
      { email },
      { name: "Shimlat Jahan Sonia", email, role: "admin" },
      { upsert: true }
    );

    return NextResponse.json({
      success: true,
      message: "Better Auth Admin Created! Now login.",
      email,
      userId: res?.user?.id,
    });
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      error: err?.message || "Setup failed",
    }, { status: 500 });
  }
}
