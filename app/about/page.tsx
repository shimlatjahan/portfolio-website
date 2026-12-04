import { connection } from "next/server";
export const instant = false;

import { connectDB } from "@/lib/db";
import { Profile } from "@/models/Profile";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { MapPin, Mail, Briefcase } from "lucide-react";

export default async function AboutPage() {
  await connection();
  await connectDB();
  const profile = await Profile.findOne().lean() as any;

  return (
    <div className="min-h-screen bg-[#090D16] text-white flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-16 w-full">
        <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">About Me</span>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold mt-2">
          {profile?.fullName || "Shimlat Jahan Sonia"}
        </h1>
        <p className="text-emerald-400 font-medium mt-1">{profile?.headline || "Full Stack Web Developer"}</p>

        <div className="mt-8 p-6 sm:p-8 rounded-2xl bg-[#111827]/80 border border-white/10 space-y-6">
          <p className="text-gray-300 leading-relaxed whitespace-pre-line">
            {profile?.bio ||
              "I am a dedicated Full Stack Web Developer specializing in building modern, secure, and user-centric web applications using React, Next.js, Node.js, and MongoDB."}
          </p>

          <div className="flex flex-wrap gap-6 pt-4 border-t border-white/10 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>{profile?.location || "Bangladesh"}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-400" />
              <span>{profile?.email || "shimlatjahansonia@gmail.com"}</span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-emerald-400" />
              <span>Open to Remote & Full-time Roles</span>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}



