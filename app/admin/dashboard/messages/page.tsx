import { connection } from "next/server";
export const instant = false;

import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { verifyAdminAction } from "@/lib/admin-guard";
import { Message } from "@/models/Message";
import { Trash2, Mail } from "lucide-react";

export default async function AdminMessagesPage() {
  await connection();
  await connectDB();
  const messages = await Message.find().sort({ createdAt: -1 }).lean() as any[];

  async function deleteMessage(formData: FormData) {
    "use server";
    await verifyAdminAction();
    await connectDB();
    await Message.findByIdAndDelete(String(formData.get("id")));
    revalidatePath("/admin/dashboard/messages");
  }

  return (
    <div className="max-w-4xl">
      <h1 className="font-heading text-2xl font-bold text-slate-900">Messages Inbox</h1>
      <p className="text-sm text-slate-500 mt-1">Messages submitted from your public contact form.</p>

      <div className="space-y-4 mt-6">
        {messages.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500 text-sm">
            No messages received yet.
          </div>
        ) : (
          messages.map((msg) => (
            <div key={String(msg._id)} className="bg-white p-5 rounded-2xl border border-slate-200 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-fuchsia-600" />
                  <h3 className="font-bold text-slate-900">{msg.subject}</h3>
                </div>
                <p className="text-xs text-slate-500">
                  From: <span className="font-semibold text-slate-700">{msg.senderName}</span> ({msg.senderEmail})
                </p>
                <p className="text-sm text-slate-700 pt-2 whitespace-pre-line">{msg.message}</p>
              </div>
              <form action={deleteMessage}>
                <input type="hidden" name="id" value={String(msg._id)} />
                <button type="submit" className="text-red-500 hover:bg-red-50 p-2 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </form>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
