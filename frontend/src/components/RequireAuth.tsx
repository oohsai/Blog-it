import { Navigate, Outlet } from "react-router-dom";
import { currentUserId } from "../lib/session";

export const RequireAuth = () =>
  currentUserId() === null ? <Navigate to="/signin" replace /> : <Outlet />;
