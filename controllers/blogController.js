// controllers/blogController.js
import cloudinary from "../utils/cloudinary.js";
import blogModel from "../models/BlogModel.js";


// Create Blog
export const createBlog = async (req, res) => {
    try {
      const { title, description, userId } = req.body;
  
      if (!req.file) {
        return res.status(400).json({ success: false, message: "Image is required" });
      }
  
      // upload to cloudinary
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "blogs"
      });
  
      const blog = await blogModel.create({
        title,
        description,
        img: { url: result.secure_url, public_id: result.public_id },
        userId
      });
  
      res.status(201).json({ success: true, blog });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

//  Get all blogs
export const getAllBlogs = async (req, res) => {
    try {
      const { userId } = req.query; 
  
      let blogs;
      if (userId) {
        blogs = await blogModel.find({ userId }).populate("userId", "name email");
      } else {
        blogs = await blogModel.find().populate("userId", "name email");
      }
  
      res.json({ success: true, blogs });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  };
  


//  Get single blog by id
export const getBlogById = async (req, res) => {
  try {
    const blog = await blogModel.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
    res.json({ success: true, blog });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update blog
export const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    const blog = await blogModel.findById(id);
    if (!blog) {
      return res.status(404).json({ success: false, message: "Blog not found" });
    }
    console.log("File received:", req.file);

    if (req.file) {
      // Delete old image from Cloudinary if it exists
      if (blog.img?.public_id) {
        await cloudinary.uploader.destroy(blog.img.public_id);
      }

      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "blogs",
      });

      blog.img = {
        url: result.secure_url,
        public_id: result.public_id,
      };
    }

    blog.title = title || blog.title;
    blog.description = description || blog.description;

    await blog.save();

    res.json({ success: true, blog });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};



// Delete blog
export const deleteBlog = async (req, res) => {
  try {
    const blog = await blogModel.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ success: false, message: "Blog not found" });
    }

    // ✅ use blog.img.public_id instead of blog.image.public_id
    if (blog.img && blog.img.public_id) {
      await cloudinary.uploader.destroy(blog.img.public_id);
    }

    await blog.deleteOne();

    res.json({ success: true, message: "Blog deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

