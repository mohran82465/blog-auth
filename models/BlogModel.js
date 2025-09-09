import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true }, 
  description: { type: String, required: true }, 
  img: { type: Object, required: true }, 
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true }
}, { timestamps: true });

const blogModel = mongoose.models.blog || mongoose.model("blog", blogSchema);
export default blogModel;
