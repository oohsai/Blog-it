import { Avatar } from "./BlogCard";
import { Link, useNavigate } from "react-router-dom";
export const AppBar = () => {
  const navigate = useNavigate();

  return (
    <div className="border-b flex justify-between px-10 py-4">
      <Link
        to={"/blogs"}
        className="flex justify-center flex-col cursor-pointer"
      >
        Blog-It
      </Link>
      <div className="flex items-center">
        <Link to={"/publish"}>
          <button
            type="button"
            className="mr-8 text-white bg-green-600 hover:bg-green-700 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 "
          >
            New
          </button>
        </Link>

        <button
          type="button"
          className="mr-4 text-sm text-slate-500 hover:underline"
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/signin");
          }}
        >
          Sign out
        </button>
        <Avatar size={"big"} name="User" />
      </div>
    </div>
  );
};
