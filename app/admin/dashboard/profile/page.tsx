import { connection } from "next/server";
export const instant = false;

import { connectDB } from "@/lib/db";
import { Profile } from "@/models/Profile";
import { updateProfileAction } from "@/actions/portfolio.actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default async function AdminProfilePage() {
  await connection();
  await connectDB();
  const profile = await Profile.findOne().lean() as any;

  async function handleSave(formData: FormData) {
    "use server";
    await updateProfileAction({
      fullName: formData.get("fullName"),
      headline: formData.get("headline"),
      bio: formData.get("bio"),
      email: formData.get("email"),
      location: formData.get("location"),
      githubUrl: formData.get("githubUrl"),
      linkedinUrl: formData.get("linkedinUrl"),
      avatarUrl: formData.get("avatarUrl"),
    });
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-heading text-2xl font-bold text-slate-900">Profile & Bio</h1>
      <p className="text-sm text-slate-500 mt-1">Update your personal info shown across the public portfolio.</p>

      <form action={handleSave} className="bg-white p-6 rounded-2xl border border-slate-200 mt-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Full Name</Label>
            <Input name="fullName" defaultValue={profile?.fullName || "Shimlat Jahan Sonia"} required />
          </div>
          <div className="space-y-1.5">
            <Label>Headline / Role</Label>
            <Input name="headline" defaultValue={profile?.headline || "Full Stack Web Developer"} required />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Bio / About Summary</Label>
          <textarea
            name="bio"
            rows={4}
            defaultValue={profile?.bio || ""}
            className="w-full rounded-md border border-slate-200 p-3 text-sm"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Public Contact Email</Label>
            <Input name="email" defaultValue={profile?.email || "shimlatjahansonia@gmail.com"} />
          </div>
          <div className="space-y-1.5">
            <Label>Location</Label>
            <Input name="location" defaultValue={profile?.location || "Bangladesh"} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>GitHub URL</Label>
            <Input name="githubUrl" defaultValue={profile?.githubUrl || ""} />
          </div>
          <div className="space-y-1.5">
            <Label>LinkedIn URL</Label>
            <Input name="linkedinUrl" defaultValue={profile?.linkedinUrl || ""} />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Avatar Photo Path</Label>
          <Input name="avatarUrl" defaultValue={profile?.avatarUrl || "/shimlat photo.jpeg"} />
        </div>

        <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">
          Save Profile Changes
        </Button>
      </form>
    </div>
  );
}



