const catchAsync = require("../utils/catchAsync");
const { blogService } = require("./../services");
const { status } = require("http-status");

const createBlog = catchAsync(async (req, res) => {
  await blogService.createBlog(req.body);
  res
    .status(status.CREATED)
    .json({ success: true, message: "Blog created successfully" });
});

const getBlogs = catchAsync(async (req, res) => {
  const blogs = await blogService.getBlogs();
  res.status(status.OK).json(blogs);
});

module.exports = {
  createBlog,
  getBlogs,
};
