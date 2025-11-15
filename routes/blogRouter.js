const router = require("express").Router()
const {getAllBlog, createBlog, getSingleBlog,updateBlog,deleteBlog} = require('../controller/blogController')

router.get("/blog", getAllBlog)
router.post("/blog", createBlog)
router.get("/blog/:blogId",getSingleBlog)
router.patch("/blog/:blogId",updateBlog)
router.delete("/blog/:blogId",deleteBlog)





















module.exports = router