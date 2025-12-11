import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function PrivateRoute({ children, roleRequired }) {
  const { role } = useContext(AuthContext);

  if (!role) return <Navigate to="/login" />;
  if (roleRequired && role !== roleRequired) return <Navigate to="/unauthorized" />;

  return children;
}
