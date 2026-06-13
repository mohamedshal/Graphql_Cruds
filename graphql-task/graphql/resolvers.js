import User from "../models/User.js";
import Post from "../models/Post.js";
import Comment from "../models/Comment.js";

const root = {
  // ================= USERS =================

  getAllUsers: async () => {
    return await User.find();
  },

  getUserById: async ({ id }) => {
    return await User.findById(id);
  },

  addUser: async ({ name, email }) => {
    return await User.create({
      name,
      email,
    });
  },

  updateUser: async ({ id, name, email }) => {
    return await User.findByIdAndUpdate(id, { name, email }, { new: true });
  },

  deleteUser: async ({ id }) => {
    return await User.findByIdAndDelete(id);
  },

  // ================= POSTS =================

  getAllPosts: async () => {
    return await Post.find();
  },

  getPostById: async ({ id }) => {
    return await Post.findById(id);
  },

  addPost: async ({ title, content, userId }) => {
    return await Post.create({
      title,
      content,
      userId,
    });
  },

  updatePost: async ({ id, title, content }) => {
    return await Post.findByIdAndUpdate(id, { title, content }, { new: true });
  },

  deletePost: async ({ id }) => {
    return await Post.findByIdAndDelete(id);
  },

  // ================= COMMENTS =================

  getAllComments: async () => {
    return await Comment.find();
  },

  getCommentById: async ({ id }) => {
    return await Comment.findById(id);
  },

  addComment: async ({ text, userId, postId }) => {
    return await Comment.create({
      text,
      userId,
      postId,
    });
  },

  updateComment: async ({ id, text }) => {
    return await Comment.findByIdAndUpdate(id, { text }, { new: true });
  },

  deleteComment: async ({ id }) => {
    return await Comment.findByIdAndDelete(id);
  },

  // ================= RELATIONSHIPS =================

  getPostsByUser: async ({ userId }) => {
    return await Post.find({ userId });
  },

  getUserByPost: async ({ postId }) => {
    const post = await Post.findById(postId);

    if (!post) return null;

    return await User.findById(post.userId);
  },

  getCommentsByPost: async ({ postId }) => {
    return await Comment.find({ postId });
  },

  getPostByComment: async ({ commentId }) => {
    const comment = await Comment.findById(commentId);

    if (!comment) return null;

    return await Post.findById(comment.postId);
  },
};

export default root;
