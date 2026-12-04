"use client";

import { useState } from "react";
import { sendContactMessageAction } from "@/actions/portfolio.actions";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { toast } from "sonner";
import { Send, Loader2, Mail, MapPin, Code2, Briefcase } from "lucide-react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      await sendContactMessageAction({
        senderName: String(formData.get("senderName")),
        senderEmail: String(formData.get("senderEmail")),
        subject: String(formData.get("subject")),
        message: String(formData.get("message")),
      });
      toast.success("Message sent successfully! I will get back to you soon.");
      form.reset();
    } catch {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0F0A1E] text-white flex flex-col relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-fuchsia-600/20 blur-3xl" />
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 py-16 w-full relative z-10">
        <span className="text-xs font-mono uppercase tracking-wider text-amber-300">Contact</span>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold mt-2 text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-rose-400 to-amber-300">
          Get In Touch
        </h1>
        <p className="text-slate-300 mt-2">Have a project idea or job opportunity? Reach out directly or send a message below.</p>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-2xl bg-white/[0.07] border border-fuchsia-400/25 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-fuchsia-500/20 border border-fuchsia-400/30 flex items-center justify-center text-fuchsia-300 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Direct Email</p>
                <a href="mailto:shimlatjahansonia@gmail.com" className="text-sm font-semibold text-white hover:text-amber-300 transition break-all">
                  shimlatjahansonia@gmail.com
                </a>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.07] border border-fuchsia-400/25 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Location & Availability</p>
                <p className="text-sm font-semibold text-white">Bangladesh (Available Remote Worldwide)</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.07] border border-fuchsia-400/25 space-y-3">
              <p className="text-xs text-slate-400">Social & Developer Profiles</p>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  className="flex-1 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 border border-fuchsia-400/25 text-xs font-semibold flex items-center justify-center gap-2 transition"
                >
                  <Code2 className="w-4 h-4 text-fuchsia-300" /> GitHub
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  className="flex-1 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 border border-fuchsia-400/25 text-xs font-semibold flex items-center justify-center gap-2 transition"
                >
                  <Briefcase className="w-4 h-4 text-amber-300" /> LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white/[0.07] border border-fuchsia-400/25 shadow-xl space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-200 mb-1.5">Your Name</label>
                <input
                  name="senderName"
                  required
                  placeholder="John Doe"
                  className="w-full rounded-xl bg-white/10 border border-fuchsia-400/30 px-4 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-200 mb-1.5">Your Email</label>
                <input
                  name="senderEmail"
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="w-full rounded-xl bg-white/10 border border-fuchsia-400/30 px-4 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-slate-200 mb-1.5">Subject</label>
              <input
                name="subject"
                required
                placeholder="Project Inquiry / Hiring"
                className="w-full rounded-xl bg-white/10 border border-fuchsia-400/30 px-4 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-200 mb-1.5">Message</label>
              <textarea
                name="message"
                rows={4}
                required
                placeholder="Write your message here..."
                className="w-full rounded-xl bg-white/10 border border-fuchsia-400/30 px-4 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-fuchsia-600 via-rose-500 to-amber-500 hover:opacity-95 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-rose-500/30 transition"
            >
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</> : <><Send className="w-4 h-4" /> Send Message</>}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}

