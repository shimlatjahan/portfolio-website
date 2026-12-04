import { connectDB } from "./db";
import { Profile } from "@/models/Profile";
import { Skill } from "@/models/Skill";
import { Project } from "@/models/Project";

export async function seedInitialPortfolioData() {
  await connectDB();

  // à§§. Profile Seed
  const existingProfile = await Profile.findOne();
  if (!existingProfile) {
    await Profile.create({
      fullName: "Shimlat Jahan Sonia",
      headline: "Full Stack Web Developer",
      subHeadline:
        "Passionate about crafting responsive, scalable, and user-focused full-stack web applications.",
      bio: "I am Shimlat Jahan Sonia, a dedicated Full Stack Developer experienced in building modern web applications using React, Next.js, Node.js, and MongoDB. I love turning complex ideas into clean, intuitive digital experiences.",
      email: "shimlatjahan@example.com",
      location: "Bangladesh",
      github: "https://github.com/shimlatjahan",
      linkedin: "https://www.linkedin.com/in/shimlat-jahan-sonia/",
      isOpenToWork: true,
    });
  }

  // à§¨. Initial Projects Seed (WedPlan & BookNook)
  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany([
      {
        title: "WedPlan â€” Wedding & Event Management Platform",
        description:
          "A full-stack wedding and event planning platform allowing users to explore venues, manage bookings, and coordinate event services seamlessly.",
        technologies: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
        liveUrl: "https://wedplan-client-9wvj.vercel.app/",
        githubUrl: "https://github.com/shimlatjahan",
        isFeatured: true,
        isPublished: true,
        order: 1,
      },
      {
        title: "BookNook â€” Online Book Store & Library",
        description:
          "An interactive book discovery and e-commerce web application featuring category filtering, book details, cart management, and responsive UI.",
        technologies: ["React", "JavaScript", "Tailwind CSS", "REST API"],
        liveUrl: "https://client-booknook.vercel.app/",
        githubUrl: "https://github.com/shimlatjahan",
        isFeatured: true,
        isPublished: true,
        order: 2,
      },
    ]);
  }

  // à§©. Initial Skills Seed
  const skillCount = await Skill.countDocuments();
  if (skillCount === 0) {
    await Skill.insertMany([
      { name: "React.js", category: "Frontend", level: "Advanced", order: 1, isActive: true },
      { name: "Next.js", category: "Frontend", level: "Intermediate", order: 2, isActive: true },
      { name: "TypeScript", category: "Frontend", level: "Intermediate", order: 3, isActive: true },
      { name: "Tailwind CSS", category: "Frontend", level: "Advanced", order: 4, isActive: true },
      { name: "Node.js", category: "Backend", level: "Intermediate", order: 5, isActive: true },
      { name: "Express.js", category: "Backend", level: "Intermediate", order: 6, isActive: true },
      { name: "MongoDB", category: "Database", level: "Intermediate", order: 7, isActive: true },
      { name: "Git & GitHub", category: "Tools", level: "Advanced", order: 8, isActive: true },
    ]);
  }
}
