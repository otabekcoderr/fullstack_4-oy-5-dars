import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  let token = localStorage.getItem("token");
  if (token == undefined) {
    <Navigate to={"/auth"}></Navigate>;
  }
  return <div>{children}</div>;
}

export default ProtectedRoute;
