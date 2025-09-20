import BlogCard from "../../components/BlogCard";

interface BlogProp {
  params: { id: string; title: string };
}

export default function BlogDetail({ params }: BlogProp) {
  return (
    <>
      <h1>Detail Blog</h1>
      <BlogCard id={params.id} title={params.title} />
    </>
  );
}
