async function getPost(id) {
  const res = await fetch("http://localhost:3000/api/posts", {
    cache: "no-store",
  });
  const posts = await res.json();
  return posts.find((p) => p.id === id);
}

export default async function ShowPost({ params }) {
  const { _id } = await params;  // 👈 unwrap the Promise
  const post = await getPost(_id);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-semibold text-gray-600">
          Post not found
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-2xl">
        <h2 className="text-2xl font-bold text-gray-800">{post.username}</h2>
        <p className="mt-4 text-gray-600 leading-relaxed">{post.content}</p>

        <div className="flex gap-4 mt-6">
          <a
            href={`/posts/${post._id}/edit`}
            className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition"
          >
            Edit
          </a>

          <a
            href="/posts"
            className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
          >
            Back
          </a>
        </div>
      </div>
    </div>
  );
}