import { AppBar } from "../components/Appbar";
import { BlogContent } from "../components/BlogContent";
import { BlogSkeletonBlog } from "../components/SkeletonBlogC";
import { useBlog } from "../hooks";
import { useParams } from "react-router-dom";

export const Blog = () => {
  const { id } = useParams();
  const { loading, blog, error } = useBlog(id ?? "");

  if (loading) {
    return <BlogSkeletonBlog />;
  }
  if (!blog) {
    return (
      <div>
        <AppBar />
        <p role="alert" className="p-10 text-center">
          {error}
        </p>
      </div>
    );
  }
  return <BlogContent blog={blog} />;
};
