import { connection } from "next/server";
export const instant = false;

import Link from "next/link";
import { connectDB } from "@/lib/db";
import { Profile } from "@/models/Profile";
import { Skill } from "@/models/Skill";
import { Project } from "@/models/Project";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { SkillIcon } from "@/components/public/SkillIcon";
import { ArrowRight, ExternalLink, GitBranch, Sparkles } from "lucide-react";

export default async function HomePage() {
  await connection();
  await connectDB();

  const [profile, skills, projects] = await Promise.all([
    Profile.findOne().lean() as any,
    Skill.find({ isActive: true }).limit(8).lean() as any,
    Project.find().sort({ createdAt: -1 }).limit(3).lean() as any,
  ]);

  return (
    <div className="min-h-screen bg-[#0F0A1E] text-white flex flex-col relative overflow-hidden">
      {/* Vibrant Glowing Background Orbs */}
      <div className="pointer-events-none absolute -top-28 -left-28 w-[420px] h-[420px] rounded-full bg-fuchsia-600/25 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -right-28 w-[420px] h-[420px] rounded-full bg-amber-500/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 left-1/3 w-[420px] h-[420px] rounded-full bg-cyan-500/20 blur-3xl" />

      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 w-full relative z-10">
        {/* Hero Section */}
        <section className="py-16 md:py-24 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 via-rose-500/20 to-amber-500/20 border border-fuchsia-400/40 text-amber-300 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
              <span>Available for Full Stack Opportunities</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Hi, I&apos;m{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-rose-400 to-amber-300">
                {profile?.fullName || "Shimlat Jahan Sonia"}
              </span>
            </h1>

            <p className="text-lg sm:text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-fuchsia-300">
              {profile?.headline || "Full Stack Web Developer"}
            </p>

            <p className="text-slate-300 leading-relaxed max-w-xl">
              {profile?.bio ||
                "Passionate Full Stack Web Developer building modern, vibrant, and scalable web applications with Next.js, TypeScript, and MongoDB."}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/projects"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-fuchsia-600 via-rose-500 to-amber-500 hover:opacity-95 text-white font-semibold text-sm flex items-center gap-2 shadow-lg shadow-rose-500/30 transition"
              >
                Explore Projects <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-fuchsia-400/30 text-white font-medium text-sm transition"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center">
            <div className="relative p-1.5 rounded-3xl bg-gradient-to-tr from-fuchsia-500 via-rose-500 to-amber-400 shadow-[0_0_60px_rgba(217,70,239,0.4)]">
              <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-[20px] overflow-hidden bg-[#181030]">
                <img
                  src={profile?.avatarUrl || "/WhatsApp Image 2026-10-05 at 8.22.22 PM.jpeg"}
                  alt={profile?.fullName || "Shimlat Jahan Sonia"}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section className="py-14 border-t border-fuchsia-500/20">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-fuchsia-200 to-amber-200">
                Featured Projects
              </h2>
              <p className="text-sm text-slate-400 mt-1">Recent full-stack applications I have engineered</p>
            </div>
            <Link href="/projects" className="text-sm font-semibold text-amber-300 hover:text-fuchsia-400 flex items-center gap-1 transition">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project: any) => (
              <div
                key={String(project._id)}
                className="rounded-2xl bg-gradient-to-b from-white/[0.09] to-white/[0.03] border border-fuchsia-400/25 hover:border-amber-400/60 p-6 flex flex-col justify-between transition shadow-xl"
              >
                <div>
                  <h3 className="font-heading text-xl font-bold text-white">{project.title}</h3>
                  <p className="text-sm text-slate-300 mt-2 line-clamp-3">{project.shortDescription}</p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.techStack?.map((tech: string) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-mono rounded-md bg-gradient-to-r from-fuchsia-500/25 to-amber-500/20 text-amber-200 border border-fuchsia-400/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 mt-6 pt-4 border-t border-white/10 text-sm font-medium">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      className="text-amber-300 hover:underline flex items-center gap-1"
                    >
                      Live Demo <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-fuchsia-300 hover:text-white flex items-center gap-1"
                    >
                      Code <GitBranch className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Preview */}
        <section className="py-14 border-t border-fuchsia-500/20">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-fuchsia-200">
                Core Tech Stack
              </h2>
              <p className="text-sm text-slate-400 mt-1">Tools and technologies I work with daily</p>
            </div>
            <Link href="/skills" className="text-sm font-semibold text-fuchsia-400 hover:text-amber-300 flex items-center gap-1 transition">
              All Skills <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skills.map((skill: any) => (
              <div
                key={String(skill._id)}
                className="p-4 rounded-2xl bg-gradient-to-br from-white/[0.09] to-white/[0.02] border border-fuchsia-400/25 hover:border-amber-400/60 flex items-center gap-3.5 transition"
              >
                <SkillIcon name={skill.name} />
                <div>
                  <p className="font-semibold text-sm text-white">{skill.name}</p>
                  <p className="text-xs text-amber-300/90">{skill.category}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
