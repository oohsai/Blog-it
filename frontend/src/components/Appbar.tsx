import { Link, useNavigate } from "react-router-dom";
export const AppBar = () => {
  const navigate = useNavigate();

  return (
    <div className="border-b flex justify-between px-4 md:px-10 py-4">
      <Link
        to={"/blogs"}
        className="flex justify-center flex-col cursor-pointer"
      >
        Blog-It
      </Link>
      <div className="flex items-center gap-4">
        <Link to={"/publish"}>
          <button
            type="button"
            className="text-white bg-green-600 hover:bg-green-700 font-medium rounded-full text-sm px-5 py-2.5 text-center"
          >
            New
          </button>
        </Link>

        <button
          type="button"
          className="text-sm text-slate-500 hover:underline"
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/signin");
          }}
        >
          Sign out
        </button>
      </div>
    </div>
  );
};
