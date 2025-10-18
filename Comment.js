import mongoose from "mongoose";
const { Schema } = mongoose;

const commentSchema = new Schema({
  post: { type: Schema.Types.ObjectId, ref: "Post", required: true },
  author: { type: Schema.Types.ObjectId, ref: "User", required: true },
  content: { type: String, required: true },
  approved: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model("Comment", commentSchema);
