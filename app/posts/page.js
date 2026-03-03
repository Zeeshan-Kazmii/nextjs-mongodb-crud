import DeleteButton from "@/components/DeleteButton";

async function getPosts() {
  const res = await fetch("http://localhost:3000/api/posts", {
    cache: "no-store",
  });
  return res.json();
}

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            All Posts
          </h1>

          <a
            href="/posts/new"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
          >
            + Create New
          </a>
        </div>

        {/* Posts Grid */}
        <div className="grid gap-6">
          {posts.map((p) => (
            <div
              key={p._id}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-gray-700">
                {p.username}
              </h3>

              <p className="text-gray-600 mt-2">
                {p.content}
              </p>

              <div className="flex gap-4 mt-4">
                <a
                  href={`/posts/${p.id}`}
                  className="text-blue-600 hover:underline"
                >
                  View
                </a>

                <DeleteButton id={p._id} />
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}