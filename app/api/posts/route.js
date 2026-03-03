import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import Post from "@/models/Post";

export async function GET() {
  await connectDB();
  const posts = await Post.find().sort({ createdAt: -1 });
  return NextResponse.json(posts);
}

export async function POST(req) {
  await connectDB();
  const { username, content } = await req.json();
  const newPost = new Post({ username, content });
  await newPost.save();
  return NextResponse.json(newPost);
}