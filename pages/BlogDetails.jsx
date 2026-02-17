import { useParams } from "react-router-dom";

export default function BlogDetails() {
  const { id } = useParams();
  const blogs = JSON.parse(localStorage.getItem("blogs")) || [];

  const blog = blogs.find((b) => b.id === Number(id));

  if (!blog) {
    return <p style={{ padding: "2rem" }}>Journal not found</p>;
  }

  return (
    <div style={{ maxWidth: "800px", margin: "2rem auto" }}>
      <h2>{blog.title}</h2>
      <p>{blog.date}</p>
      <p style={{ marginTop: "1.5rem", lineHeight: "1.7" }}>
        {blog.content}
      </p>
    </div>
  );
}
