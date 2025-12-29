import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
  },
  postedById: {
    type: String, 
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const conversationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, 
    },
    memberIds: {
      type: [String],
      required: true,
      default: [] 
    },
    messages: {
      type: [messageSchema],
      required: true,
      default: [] 
    },

  },
  { timestamps: true }
);

export default mongoose.model("Conversation", conversationSchema);
