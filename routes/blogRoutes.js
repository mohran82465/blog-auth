import express from "express";
import userAuth from "../middleware/userAuth.js";
import { createBlog, deleteBlog, getAllBlogs, getBlogById, updateBlog } from "../controllers/blogController.js";
import upload from "../middleware/upload.js";

const blogRouter = express.Router(); 

blogRouter.post('/',userAuth,upload.single("image"),createBlog); 
blogRouter.get('/',userAuth,getAllBlogs); 
blogRouter.get('/:id',userAuth,getBlogById); 
blogRouter.put('/:id',userAuth,upload.single("image"),updateBlog); 
blogRouter.delete('/:id',userAuth,deleteBlog); 

export default blogRouter; 