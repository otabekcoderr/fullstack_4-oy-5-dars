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

import CreatePost from "./pages/admin/CreatePosts";
import ProtectedRoute from "./components/ProtectedRoute";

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
        path: "posts/:id",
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
        path: "postCreate",
        element: <CreatePost></CreatePost>,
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
]);

function App() {
  return (
    <>
      <RouterProvider router={routes} />
    </>
  );
}
export default App;
