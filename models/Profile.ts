import mongoose, { Schema, Document } from "mongoose";

export interface IProfile extends Document {
  fullName: string;
  headline: string;
  subHeadline: string;
  bio: string;
  avatarUrl: string;
  resumeUrl: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  isOpenToWork: boolean;
}

const ProfileSchema = new Schema<IProfile>(
  {
    fullName: { type: String, required: true, default: "Shimlat Jahan Sonia" },
    headline: { type: String, required: true, default: "Full Stack Web Developer" },
    subHeadline: {
      type: String,
      default: "Building scalable, user-centric web applications with modern technologies.",
    },
    bio: { type: String, required: true },
    avatarUrl: { type: String, default: "" },
    resumeUrl: { type: String, default: "" },
    email: { type: String, required: true },
    phone: { type: String, default: "" },
    location: { type: String, default: "Bangladesh" },
    github: { type: String, default: "https://github.com/shimlatjahan" },
    linkedin: { type: String, default: "https://www.linkedin.com/in/shimlat-jahan-sonia/" },
    isOpenToWork: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Profile =
  mongoose.models.Profile || mongoose.model<IProfile>("Profile", ProfileSchema);