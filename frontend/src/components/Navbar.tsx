import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="p-5 bg-slate-50">
      <div className="flex items-center justify-start">
        <Link to="/">
          <img src="/icon.svg" alt="Blog-It" className="w-12 h-12" />
        </Link>

        <Link to="/" className="pl-10">
          Home
        </Link>
        <Link to="/signin" className="pl-10">
          Sign In
        </Link>
        <Link to="/signup" className="pl-10">
          Sign Up
        </Link>
      </div>
    </div>
  );
}
