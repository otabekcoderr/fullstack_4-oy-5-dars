import searchIcon from "../../assets/image/f9bb81e576c1a361c61a8c08945b2c48-search-icon.webp";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

function AdminPosts() {
  const [state, setState] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function getData() {
      try {
        let res = await fetch("https://blogify-oquvchi.vercel.app/api/posts");
        if (!res.ok) {
          throw new Error("Apida muammo!");
        }

        let data = await res.json();

        setState(data.posts);
      } catch (error) {
        toast(error);
      }
    }

    getData();
  }, []);

  async function delPost(id) {
    try {
      const token = localStorage.getItem("token");
      let res = await fetch(
        `https://blogify-oquvchi.vercel.app/api/posts/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!res.ok) {
        throw new Error("xato");
      }

      setState((posts) => posts.filter((post) => post.id !== id));
      toast.success("Post deleted successfully");
    } catch (error) {
      toast.error(error.message);
    }
  }

  const searchedPosts = state.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <>
      <div className="wrapperpost py-6 px-4 sm:px-6 lg:py-10 lg:px-10 flex flex-col w-full gap-5">
        <div className="head flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div className="head-text">
            <h1 className="text-[26px] sm:text-[30px] font-[700]">
              Manage Posts
            </h1>
            <p className="text-sm sm:text-base font-normal text-[#6B7280]">
              Manage, edit, and organize all your blog articles.
            </p>
          </div>
          <div className="shrink-0">
            <Link to="/admin/createpost" className="block w-full sm:w-auto">
              <button className="w-full sm:w-auto border-none bg-[#4346EF] py-3 px-6 rounded-xl text-white text-[14px] font-medium cursor-pointer whitespace-nowrap disabled:opacity-60">
                + Create Post
              </button>
            </Link>
          </div>
        </div>
        <div className="head-sort">
          <div className="search !mt-0 !max-w-[440px]">
            <div className="sarch-icon-img">
              <img src={searchIcon} alt="search btn icon" />
            </div>
            <input
              type="search"
              name="post-search"
              id="post-search"
              placeholder="Search posts..."
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="max-h-[480px] w-full overflow-y-auto overflow-x-auto rounded-[8px] border border-[#F3F4F6]">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead className="sticky top-0 z-10 bg-[#F9FAFB] text-[13px] font-medium text-[#6B7280]">
              <tr className="border-b border-[#E5E7EB]">
                <th className="py-3 px-4 font-medium">Title</th>
                <th className="py-3 px-4 font-medium">Category</th>
                <th className="py-3 px-4 font-medium">Date</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 text-right font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#F3F4F6] text-[14px]">
              {/* .map() qilganingizda <tr> ichidagi badge va tugmalarga whitespace-nowrap bering */}
              {searchedPosts.map((item) => (
                <tr key={item.id} className="hover:bg-[#FAFAFA] ">
                  <td className="py-4 px-4 font-medium text-[#111827]">
                    {item.title}
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="inline-flex shrink-0 rounded-full bg-[#EEF2FF] px-3 py-1 text-[12px] font-medium text-[#4F46E5]">
                      {item.category}
                    </span>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-[#6B7280]">
                    {item.createdAt.slice(0, 10)}
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="inline-flex shrink-0 rounded-full bg-[#DCFCE7] px-3 py-1 text-[12px] font-medium text-[#16A34A]">
                      Published
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-4 text-[13px] font-medium">
                      <button
                        type="button"
                        className="text-[#4F46E5] hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="text-[#EF4444] hover:underline"
                        onClick={() => delPost(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
export default AdminPosts;
