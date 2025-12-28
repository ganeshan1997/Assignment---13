// Import packages
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json()); 

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/databaseTask")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Import Post Model
const Post = require("./models/Post");

// ================= ROUTES =================

// GET - All posts
app.get("/getPosts", async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

// POST - Add post
app.post("/addPosts", async (req, res) => {
  const post = new Post({
    title: req.body.title,
    content: req.body.content
  });

  await post.save();
  res.json({ message: "Post Added Successfully" });
});

// DELETE - Delete post
app.delete("/delPosts/:id", async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: "Post Deleted" });
});

// PATCH - Update post
app.patch("/post/:id", async (req, res) => {
  await Post.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Post Updated" });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
