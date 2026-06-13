import { buildSchema } from "graphql";

const schema = buildSchema(`

type User {
  id: ID!
  name: String!
  email: String!
}

type Post {
  id: ID!
  title: String!
  content: String!
  userId: ID!
}

type Comment {
  id: ID!
  text: String!
  userId: ID!
  postId: ID!
}

type Query {

  getAllUsers: [User]
  getUserById(id: ID!): User

  getAllPosts: [Post]
  getPostById(id: ID!): Post

  getAllComments: [Comment]
  getCommentById(id: ID!): Comment

  getPostsByUser(userId: ID!): [Post]

  getUserByPost(postId: ID!): User

  getCommentsByPost(postId: ID!): [Comment]

  getPostByComment(commentId: ID!): Post
}

type Mutation {

  addUser(
    name: String!
    email: String!
  ): User

  updateUser(
    id: ID!
    name: String
    email: String
  ): User

  deleteUser(
    id: ID!
  ): User

  addPost(
    title: String!
    content: String!
    userId: ID!
  ): Post

  updatePost(
    id: ID!
    title: String
    content: String
  ): Post

  deletePost(
    id: ID!
  ): Post

  addComment(
    text: String!
    userId: ID!
    postId: ID!
  ): Comment

  updateComment(
    id: ID!
    text: String
  ): Comment

  deleteComment(
    id: ID!
  ): Comment
}

schema {
  query: Query
  mutation: Mutation
}

`);

export default schema;
