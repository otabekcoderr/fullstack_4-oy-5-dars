import { createBrowserRouter, RouterProvider } from "react-router-dom";

//Layouts
import PublicLayout from "./layout/PublicLayout";
import AuthLayout from "./layout/AuthLayout";
import AdminLayout from "./layout/AdminLayout";

//pages
import Home from "./pages/public/Home";
import Posts from "./pages/public/Posts";
import PostDetails from "./pages/public/PostDetails";

import Login from "./pages/auth/Login";
import Dashboard from "./pages/admin/Dashboard";

import AdminPosts from "./pages/admin/AdminPosts";
import ProtectedRoute from "./components/ProtectedRoute";
import CreatePost from "./pages/admin/CreatePost";
import SignUpNotFound from "./pages/auth/SignUpNotFound";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
      {
        path: "posts",
        element: <Posts></Posts>,
      },
      {
        path: "postDetails/:id",
        element: <PostDetails></PostDetails>,
      },
    ],
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "/admin/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/admin/adminpost",
        element: <AdminPosts />,
      },
      {
        path: "/admin/createpost",
        element: <CreatePost />,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Login></Login>,
      },
    ],
  },
  {
    path: "/signup",
    element: <SignUpNotFound />,
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={routes} />
    </>
  );
}
export default App;
