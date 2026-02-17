import React, { use } from "react";
import { Navigate, useLocation } from "react-router";
import { AuthContext } from "../contexts/AuthContext";
import Loading from "../Components/Loading/Loading";

const PrivateRoutes = ({ children }) => {
  const { user, loading } = use(AuthContext);
  const location = useLocation();
  if (loading) {
    return <Loading></Loading>;
  }
  if (user) {
    return  children ;
  }
  return <Navigate to="/login" state={location?.pathname}></Navigate>;
};

export default PrivateRoutes;
