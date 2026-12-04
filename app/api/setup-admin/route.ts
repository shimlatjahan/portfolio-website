import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { MongoClient } from "mongodb";

export async function GET() {
  try {
    const email = process.env.ADMIN_EMAIL?.trim();
    const password = process.env.ADMIN_PASSWORD?.trim();

    if (!email || !password) {
      return NextResponse.json({ success: false, error: "ADMIN_EMAIL or ADMIN_PASSWORD missing in .env.local" }, { status: 400 });
    }

    const client = new MongoClient(process.env.MONGODB_URI!);
    await client.connect();
    const db = client.db();

    // পুরোনো কোনো ইউজার বা পাসওয়ার্ড থাকলে মুছে একদম ফ্রেশভাবে তৈরি করা
    const oldUser = await db.collection("user").findOne({ email });
    if (oldUser) {
      await db.collection("account").deleteMany({ userId: oldUser._id });
      await db.collection("session").deleteMany({ userId: oldUser._id });
      await db.collection("user").deleteOne({ _id: oldUser._id });
    }

    // নতুন করে অ্যাডমিন তৈরি
    const res = await auth.api.signUpEmail({
      body: { email, password, name: "Shimlat Jahan Sonia" },
    });

    await db.collection("user").updateOne({ email }, { $set: { role: "admin" } });
    await client.close();

    return NextResponse.json({
      success: true,
      message: "Fresh Admin Created! Now login with these credentials.",
      email,
      passwordLength: password.length,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

