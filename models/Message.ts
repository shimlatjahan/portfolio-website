import mongoose, { Schema, Document } from "mongoose";

export interface IMessage extends Document {
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  isRead: boolean;
}

const MessageSchema = new Schema<IMessage>(
  {
    senderName: { type: String, required: true, trim: true },
    senderEmail: { type: String, required: true, trim: true },
    subject: { type: String, default: "Portfolio Inquiry" },
    message: { type: String, required: true },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Message =
  mongoose.models.Message || mongoose.model<IMessage>("Message", MessageSchema);