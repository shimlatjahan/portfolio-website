"use server";

import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { verifyAdminAction } from "@/lib/admin-guard";
import { Profile } from "@/models/Profile";
import { Skill } from "@/models/Skill";
import { Project } from "@/models/Project";
import { Experience } from "@/models/Experience";
import { Education } from "@/models/Education";
import { Message } from "@/models/Message";

export async function updateProfileAction(data: any) {
  await verifyAdminAction();
  await connectDB();
  await Profile.findOneAndUpdate({}, data, { upsert: true, new: true });
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/contact");
  revalidatePath("/admin/dashboard/profile");
  return { success: true };
}

export async function createSkillAction(data: any) {
  await verifyAdminAction();
  await connectDB();
  await Skill.create(data);
  revalidatePath("/");
  revalidatePath("/skills");
  revalidatePath("/admin/dashboard/skills");
  return { success: true };
}

export async function toggleSkillStatusAction(id: string, isActive: boolean) {
  await verifyAdminAction();
  await connectDB();
  await Skill.findByIdAndUpdate(id, { isActive });
  revalidatePath("/");
  revalidatePath("/skills");
  revalidatePath("/admin/dashboard/skills");
  return { success: true };
}

export async function deleteSkillAction(id: string) {
  await verifyAdminAction();
  await connectDB();
  await Skill.findByIdAndDelete(id);
  revalidatePath("/");
  revalidatePath("/skills");
  revalidatePath("/admin/dashboard/skills");
  return { success: true };
}

export async function createProjectAction(data: any) {
  await verifyAdminAction();
  await connectDB();
  await Project.create(data);
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/admin/dashboard/projects");
  return { success: true };
}

export async function toggleProjectFeaturedAction(id: string, isFeatured: boolean) {
  await verifyAdminAction();
  await connectDB();
  await Project.findByIdAndUpdate(id, { isFeatured });
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/admin/dashboard/projects");
  return { success: true };
}

export async function deleteProjectAction(id: string) {
  await verifyAdminAction();
  await connectDB();
  await Project.findByIdAndDelete(id);
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/admin/dashboard/projects");
  return { success: true };
}

export async function sendContactMessageAction(data: {
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
}) {
  await connectDB();
  await Message.create(data);
  revalidatePath("/admin/dashboard/messages");
  return { success: true };
}

