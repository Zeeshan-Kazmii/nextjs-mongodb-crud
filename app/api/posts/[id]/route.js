import { connectDB} from "@/lib/mongodb";
import Post from "@/models/Post";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

export async function GET(req, context) {
  const {id} = await context.params;

  if(!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid post ID" }, { status: 400 });
  }
  await connectDB();
  const post = await Post.findById(id);
  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  return NextResponse.json(post);
}

export async function PATCH(req, context) {
  const {id} =await context.params;
  const { content } = await req.json();

  if(!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid post ID" }, { status: 400 });
  }
 await connectDB(); 
  const updatedPost = await Post.findByIdAndUpdate(id, { content }, { returnDocument: "after"  });
  if (!updatedPost) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  return NextResponse.json(updatedPost);
}

export async function DELETE(req, context) {
  const { id } = await context.params;
  if(!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid post ID" }, { status: 400 });
  }
  await connectDB();
  const deletedPost = await Post.findByIdAndDelete(id);
  if (!deletedPost) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}