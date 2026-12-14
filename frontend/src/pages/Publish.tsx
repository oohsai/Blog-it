import { AppBar } from "../components/Appbar";
import { useNavigate, useParams } from "react-router-dom";
import { ChangeEvent, useState } from "react";
import { Blog, useBlog } from "../hooks";
import { api, errorMessage } from "../lib/api";
import { currentUserId } from "../lib/session";

export const Publish = () => {
  const { id } = useParams();
  return id ? <EditPost key={id} id={id} /> : <PostForm key="new" />;
};

function EditPost({ id }: { id: string }) {
  const { loading, blog, error } = useBlog(id);
  if (blog && blog.authorId === currentUserId()) {
    return <PostForm blog={blog} />;
  }
  return (
    <div>
      <AppBar />
      <p className="p-10 text-center">
        {loading ? "Loading..." : error || "You can only edit your own posts."}
      </p>
    </div>
  );
}

function PostForm({ blog }: { blog?: Blog }) {
  const [title, setTitle] = useState(blog?.title ?? "");
  const [description, setDescription] = useState(blog?.content ?? "");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const navigate = useNavigate();

  async function save() {
    setError("");
    setPending(true);
    try {
      const body = { title, content: description };
      const response = blog
        ? await api.put("/blog", { ...body, id: blog.id })
        : await api.post("/blog", body);
      navigate(`/blog/${response.data.id}`);
    } catch (error) {
      setError(errorMessage(error));
      setPending(false);
    }
  }

  return (
    <div>
      <AppBar />
      <div className="flex justify-center w-full pt-8">
        <div className="max-w-screen-lg w-full">
          <input
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            type="text"
            className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
            placeholder="Title"
            value={title}
          />

          <TextEditor
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
            }}
          />
          <button
            onClick={save}
            disabled={pending || !title.trim() || !description.trim()}
            type="button"
            className="mt-4 inline-flex items-center px-5 py-2.5 text-sm font-medium text-center text-white bg-blue-700 rounded-lg focus:ring-4 focus:ring-blue-200 dark:focus:ring-blue-900 hover:bg-blue-800 disabled:opacity-50"
          >
            {blog ? "Save changes" : "Publish post"}
          </button>
          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function TextEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
}) {
  return (
    <div className="mt-2">
      <div className="w-full mb-4 ">
        <div className="flex items-center justify-between border">
          <div className="my-2 bg-white rounded-b-lg w-full">
            <label className="sr-only">Publish post</label>
            <textarea
              value={value}
              onChange={onChange}
              id="editor"
              rows={8}
              className="focus:outline-none block w-full px-0 text-sm text-gray-800 bg-white border-0 pl-2"
              placeholder="Write an article..."
              required
            />
          </div>
        </div>
      </div>
    </div>
  );
}
