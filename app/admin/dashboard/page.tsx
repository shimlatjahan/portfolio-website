import { connection } from "next/server";
export const instant = false;

import { connectDB } from "@/lib/db";
import { Skill } from "@/models/Skill";
import { Project } from "@/models/Project";
import { Code2, FolderKanban } from "lucide-react";

export default async function DashboardOverviewPage() {
  await connection();
  await connectDB();
  const [skillsCount, projectsCount] = await Promise.all([
    Skill.countDocuments(),
    Project.countDocuments(),
  ]);

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-slate-900">Dashboard Overview</h1>
      <p className="text-slate-500 text-sm mt-1">Manage your portfolio content seamlessly.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8 max-w-2xl">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Total Projects</p>
            <p className="text-3xl font-heading font-bold mt-1">{projectsCount}</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <FolderKanban className="w-6 h-6" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Total Skills</p>
            <p className="text-3xl font-heading font-bold mt-1">{skillsCount}</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
            <Code2 className="w-6 h-6" />
          </div>
        </div>
      </div>
    </div>
  );
}


