import EditPost from "@/components/EditPost";

export default async function EditPage({ params }) {
  const { id } = await params; // Required in Next 16

  return <EditPost postId={id} />;
}
