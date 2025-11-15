const Blog = require('../models/blog')

const getAllBlog = async (req, res) => {
     try {
        const blog = await Blog.find({})
        res.status(200).json ({success: true, blog})
        } catch (error) {
        res.status(500).json ({success: false, error: error.message})
        }
    
}
const createBlog = async (req, res) => {
const {title, content, author} = req.body
if (!title || !content || !author) {
        return res.status(400).json ({success: false, error: "please provide necessary information"})
}
  try {
        const blog = await Blog.create(req.body)
        res.status(201).json({success: true, blog})
        
  } catch (error) {
        res.status(500).json ({success: false, error: error.message})
        
  }
        
}
const getSingleBlog = async (req, res) => {
       const {blogId} = req.params
       try {
        const blog = await Blog.findById({_id: blogId})
        res.status(200).json ({success: true, blog})
        
       } catch (error) {
        res.status(500).json ({success: false,error})
        
       }
        
}
const updateBlog =async (req,res) => {
        const {blogId} = req.params
        try {
        const blog = await Blog.findByIdAndUpdate({_id: blogId},req.body,{new:true, runValidators: true})
        res.status(200).json ({success: true, blog})
                
        } catch (error) {
                res.status(500).json ({success: false,error})
                
        }
        
}
const deleteBlog = async (req,res) => {
        const {blogId} = req.params
        try {
                const blog =await Blog.findByIdAndDelete({_id: blogId})
                res.status(200).json ({success: true, message: "Blog deleted successfully"})
                
        } catch (error) {
                res.status(500).json ({success: false, error})
                
        }
        
}





module.exports = {getAllBlog, createBlog, getSingleBlog,updateBlog,deleteBlog} 