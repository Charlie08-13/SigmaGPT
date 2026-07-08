import mongoose from "mongoose";

const threadSchema = new mongoose.Schema(
  {
    threadId: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    messages: [
      {
        role: String,
        content: String,
      },
    ],
  },
  { timestamps: true }
);

const Thread = mongoose.model("Thread", threadSchema);

export default Thread;
