import mongoose from "mongoose";
const { Schema } = mongoose;

const postSchema = new Schema({
  title: { type: String, required: true },
  slug: { type: String, index: true, unique: true },
  content: { type: String, required: true },
  author: { type: Schema.Types.ObjectId, ref: "User", required: true },
  categories: [{ type: Schema.Types.ObjectId, ref: "Category" }],
  featuredImage: { type: String },
  published: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model("Post", postSchema);
