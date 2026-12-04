import { connection } from "next/server";
export const instant = false;

import { connectDB } from "@/lib/db";
import { Project } from "@/models/Project";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { ExternalLink, GitBranch } from "lucide-react";

export default async function ProjectsPage() {
  await connection();
  await connectDB();
  const projects = await Project.find().sort({ createdAt: -1 }).lean() as any[];

  return (
    <div className="min-h-screen bg-[#090D16] text-white flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 py-16 w-full">
        <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">Portfolio</span>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold mt-2">All Projects</h1>
        <p className="text-gray-400 mt-2">A collection of full-stack web applications and systems built by me.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {projects.map((project) => (
            <div
              key={String(project._id)}
              className="rounded-2xl bg-[#111827]/80 border border-white/10 hover:border-emerald-500/40 p-6 flex flex-col justify-between transition"
            >
              <div>
                <h2 className="font-heading text-xl font-bold text-white">{project.title}</h2>
                <p className="text-sm text-gray-400 mt-2">{project.shortDescription}</p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {project.techStack?.map((tech: string) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-mono rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 mt-6 pt-4 border-t border-white/10 text-sm">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" className="text-emerald-400 hover:underline flex items-center gap-1">
                    Live Demo <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" className="text-gray-300 hover:text-white flex items-center gap-1">
                    GitBranch <GitBranch className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}




