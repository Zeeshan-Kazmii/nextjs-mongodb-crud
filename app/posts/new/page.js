"use client";

import { useRouter } from "next/navigation";

export default function NewPost() {
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();

    const form = e.target;

    await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: form.username.value,
        content: form.content.value,
      }),
    });

    router.push("/posts");
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Create New Post
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <input
              name="username"
              placeholder="Enter username"
              required
              className="w-full border text-gray-400 border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Content
            </label>
            <textarea
              name="content"
              placeholder="Write your post..."
              required
              rows="4"
              className="w-full border text-gray-400 border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            Create Post
          </button>

        </form>
      </div>
    </div>
  );
}