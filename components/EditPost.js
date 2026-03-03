"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function EditPost({ postId }) {
  const router = useRouter();

  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Fetch post on mount
  useEffect(() => {
    if (!postId) return;

    async function fetchPost() {
      try {
        const res = await fetch(`/api/posts/${postId}`);

        if (!res.ok) {
          throw new Error("Failed to fetch post");
        }

        const data = await res.json();
        setContent(data.content || "");
      } catch (err) {
        console.error(err);
        setError("Could not load post.");
      } finally {
        setLoading(false);
      }
    }

    fetchPost();
  }, [postId]);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!postId) {
      console.error("postId is undefined");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const res = await fetch(`/api/posts/${postId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      if (!res.ok) {
        throw new Error("Failed to update post");
      }

      router.push("/posts");
      router.refresh();
    } catch (err) {
      console.error(err);
      setError("Update failed.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading post...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">
          Edit Post
        </h1>

        {error && (
          <p className="text-red-500 mb-4 text-sm">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600 transition font-medium disabled:opacity-50"
          >
            {submitting ? "Updating..." : "Update"}
          </button>
        </form>
      </div>
    </div>
  );
}
// "use client";

// import { useRouter } from "next/navigation";
// import { useState, useEffect } from "react";

// export default function EditPost({ postId }) {
//   const router = useRouter();
//   const [content, setContent] = useState("");
// // const [loading, setLoading] = useState(true);
//   // Fetch the current post content on mount
//   useEffect(() => {
//   if (!postId) return; // ✅ STOP if undefined

//   async function fetchPost() {
//     try {
//       const res = await fetch(`/api/posts/${postId}`);

//       if (!res.ok) {
//         console.error("Failed to fetch post");
//         return;
//       }

//       const post = await res.json();
//       setContent(post.content || "");
//     } catch (err) {
//       console.error("Error fetching post:", err);
//     }
//   }

//   fetchPost();
// }, [postId]);

//   async function handleSubmit(e) {
//     e.preventDefault();

//     await fetch(`/api/posts/${postId}`, {
//       method: "PATCH",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         content: content,
//       }),
//     });

//     router.push("/posts");
//   }
// // if (loading) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center">
// //         <p className="text-lg text-gray-600">Loading post...</p>
// //       </div>
// //     );
// //   }
//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
//       <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
//         <h1 className="text-2xl font-bold mb-6 text-gray-800">Edit Post</h1>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <textarea
//             name="content"
//             value={content}
//             onChange={(e) => setContent(e.target.value)}
//             rows={6}
//             className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
//           />

//           <button
//             type="submit"
//             className="w-full bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600 transition font-medium"
//           >
//             Update
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }