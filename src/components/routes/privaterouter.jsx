import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { authcontext } from "../../provider/authprovider";
import Loading from "../loading";

const Privaterouter = ({ children }) => {
  const { user, loading } = useContext(authcontext);
  const location = useLocation();

  if (loading) {
    return <Loading />; 
  }
console.log("user in private router = ",user);
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default Privaterouter;
