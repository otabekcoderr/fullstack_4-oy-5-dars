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

//components
// import Header from "./components/Header";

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
        path: "postDetails",
        element: <PostDetails></PostDetails>,
      },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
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
