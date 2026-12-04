import { connection } from "next/server";
export const instant = false;

import { connectDB } from "@/lib/db";
import { Skill } from "@/models/Skill";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";

export default async function SkillsPage() {
  await connection();
  await connectDB();
  const skills = await Skill.find({ isActive: true }).sort({ category: 1 }).lean() as any[];

  return (
    <div className="min-h-screen bg-[#090D16] text-white flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 py-16 w-full">
        <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">Technical Arsenal</span>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold mt-2">Skills & Technologies</h1>
        <p className="text-gray-400 mt-2">Frameworks, languages, and tools I use to bring ideas to life.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {skills.map((skill) => (
            <div key={String(skill._id)} className="p-5 rounded-2xl bg-[#111827]/80 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-heading font-semibold text-lg">{skill.name}</h3>
                <span className="text-xs font-mono text-emerald-400">{skill.proficiency}%</span>
              </div>
              <p className="text-xs text-gray-400 mb-3">{skill.category}</p>
              <div className="w-full h-2 rounded-full bg-gray-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full"
                  style={{ width: `${skill.proficiency}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}



