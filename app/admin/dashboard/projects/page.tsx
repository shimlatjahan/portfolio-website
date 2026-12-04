import { connection } from "next/server";
export const instant = false;

import { connectDB } from "@/lib/db";
import { Project } from "@/models/Project";
import { createProjectAction, deleteProjectAction } from "@/actions/portfolio.actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, ExternalLink } from "lucide-react";

export default async function AdminProjectsPage() {
  await connection();
  await connectDB();
  const projects = await Project.find().sort({ createdAt: -1 }).lean() as any[];

  async function addProject(formData: FormData) {
    "use server";
    const techRaw = String(formData.get("techStack") || "");
    await createProjectAction({
      title: formData.get("title"),
      slug: String(formData.get("title")).toLowerCase().replace(/\s+/g, "-"),
      shortDescription: formData.get("shortDescription"),
      techStack: techRaw.split(",").map((t) => t.trim()).filter(Boolean),
      liveUrl: formData.get("liveUrl"),
      githubUrl: formData.get("githubUrl"),
      isFeatured: true,
    });
  }

  async function removeProject(formData: FormData) {
    "use server";
    await deleteProjectAction(String(formData.get("id")));
  }

  return (
    <div className="max-w-4xl">
      <h1 className="font-heading text-2xl font-bold text-slate-900">Projects CMS</h1>
      <p className="text-sm text-slate-500 mt-1">Showcase and manage your web development projects.</p>

      <form action={addProject} className="bg-white p-6 rounded-2xl border border-slate-200 mt-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input name="title" placeholder="Project Title (e.g. WedPlan)" required />
          <Input name="techStack" placeholder="Tech Stack (comma separated: Next.js, MongoDB)" required />
        </div>
        <Input name="shortDescription" placeholder="Short description of the project..." required />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input name="liveUrl" placeholder="Live Demo URL (https://...)" />
          <Input name="githubUrl" placeholder="GitHub Repo URL (https://...)" />
        </div>
        <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">+ Publish Project</Button>
      </form>

      <div className="space-y-4 mt-8">
        {projects.map((project) => (
          <div key={String(project._id)} className="bg-white p-5 rounded-2xl border border-slate-200 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-heading font-bold text-lg text-slate-900">{project.title}</h3>
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" className="text-emerald-600 hover:underline text-xs flex items-center gap-1">
                    Live <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              <p className="text-sm text-slate-600 mt-1">{project.shortDescription}</p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {project.techStack?.map((tech: string) => (
                  <span key={tech} className="px-2.5 py-0.5 text-xs font-mono bg-slate-100 text-slate-700 rounded-md">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <form action={removeProject}>
              <input type="hidden" name="id" value={String(project._id)} />
              <button type="submit" className="text-red-500 hover:bg-red-50 p-2 rounded-lg">
                <Trash2 className="w-4 h-4" />
              </button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}



