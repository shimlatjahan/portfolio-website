import { connection } from "next/server";
export const instant = false;

import { connectDB } from "@/lib/db";
import { Skill } from "@/models/Skill";
import { createSkillAction, deleteSkillAction } from "@/actions/portfolio.actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2 } from "lucide-react";

export default async function AdminSkillsPage() {
  await connection();
  await connectDB();
  const skills = await Skill.find().sort({ category: 1 }).lean() as any[];

  async function addSkill(formData: FormData) {
    "use server";
    await createSkillAction({
      name: formData.get("name"),
      category: formData.get("category"),
      proficiency: Number(formData.get("proficiency") || 85),
      isActive: true,
    });
  }

  async function removeSkill(formData: FormData) {
    "use server";
    await deleteSkillAction(String(formData.get("id")));
  }

  return (
    <div className="max-w-4xl">
      <h1 className="font-heading text-2xl font-bold text-slate-900">Skills & Technologies</h1>
      <p className="text-sm text-slate-500 mt-1">Add or remove technical skills displayed on your site.</p>

      <form action={addSkill} className="bg-white p-5 rounded-2xl border border-slate-200 mt-6 grid grid-cols-1 sm:grid-cols-4 gap-3">
        <Input name="name" placeholder="Skill (e.g. Next.js)" required />
        <select name="category" className="rounded-md border border-slate-200 px-3 text-sm bg-white">
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
          <option value="Database">Database</option>
          <option value="Tools">Tools</option>
        </select>
        <Input name="proficiency" type="number" min="1" max="100" defaultValue={85} placeholder="Proficiency %" />
        <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">+ Add Skill</Button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        {skills.map((skill) => (
          <div key={String(skill._id)} className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <p className="font-semibold text-slate-900">{skill.name}</p>
              <p className="text-xs text-slate-500">{skill.category} • {skill.proficiency}%</p>
            </div>
            <form action={removeSkill}>
              <input type="hidden" name="id" value={String(skill._id)} />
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



