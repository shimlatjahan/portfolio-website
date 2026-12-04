import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";

export async function GET() {
  try {
    await connectDB();
    const email = process.env.ADMIN_EMAIL?.trim();
    const password = process.env.ADMIN_PASSWORD?.trim();

    if (!email || !password) {
      return NextResponse.json({ error: "ADMIN_EMAIL or ADMIN_PASSWORD missing" }, { status: 400 });
    }

    // পুরোনো কোনো ইউজার বা অ্যাকাউন্ট থাকলে পরিষ্কার করা
    const db = mongoose.connection.db;
    if (db) {
      await db.collection("user").deleteMany({ email });
      await db.collection("account").deleteMany({ accountId: email });
    }

    // Better Auth-এর নিজস্ব সিস্টেমে অ্যাডমিন তৈরি করা
    const res = await auth.api.signUpEmail({
      body: {
        email,
        password,
        name: "Shimlat Jahan Sonia",
      },
    });

    // রোল admin সেট করা
    if (db) {
      await db.collection("user").updateOne({ email }, { $set: { role: "admin" } });
    }

    return NextResponse.json({
      success: true,
      message: "Better Auth Admin Created! Now login.",
      email,
      userId: res?.user?.id,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Setup failed";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
