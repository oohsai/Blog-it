import { useSearchParams } from "react-router-dom";
import { AppBar } from "../components/Appbar";
import { BlogCard } from "../components/BlogCard";
import { BlogSkeleton } from "../components/Skeleton";
import { useBlogs } from "../hooks";
import { formatDate } from "../lib/session";

export const Blogs = () => {
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, Math.trunc(Number(params.get("page"))) || 1);
  const { loading, blogs, totalPages, error } = useBlogs(page);

  if (loading) {
    return (
      <div>
        <AppBar />
        <div className="flex justify-center">
          <div>
            <BlogSkeleton />
            <BlogSkeleton />
            <BlogSkeleton />
            <BlogSkeleton />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div>
      <AppBar />
      <div className="flex justify-center">
        <div>
          {error && (
            <p role="alert" className="p-10">
              {error}
            </p>
          )}
          {!error && blogs.length === 0 && <p className="p-10">No posts yet.</p>}
          {blogs.map((blog) => (
            <BlogCard
              key={blog.id}
              id={blog.id}
              authorName={blog.author.name || "Anonymous"}
              title={blog.title}
              content={blog.content}
              publishedDate={formatDate(blog.createdAt)}
            />
          ))}
          {totalPages > 1 && (
            <div className="flex justify-between p-4 text-sm">
              <button
                type="button"
                className="disabled:invisible"
                disabled={page <= 1}
                onClick={() => setParams({ page: String(page - 1) })}
              >
                Previous
              </button>
              <span>
                Page {page} of {totalPages}
              </span>
              <button
                type="button"
                className="disabled:invisible"
                disabled={page >= totalPages}
                onClick={() => setParams({ page: String(page + 1) })}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
