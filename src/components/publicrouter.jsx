import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { authcontext } from "../provider/authprovider";
import Loading from "./loading";

const PublicRoute = ({ children }) => {
  const { user, loading } = useContext(authcontext);

  if (loading) return <Loading></Loading>;
  if (user) return <Navigate to="/" replace />;

  return children;
};

export default PublicRoute;
