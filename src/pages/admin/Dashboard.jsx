//img
import TotalPosts_svg from "../../assets/image/totalposts.svg";
import Categories_svg from "../../assets/image/categoris.svg";
import TotalWievs_svg from "../../assets/image/totalwievs.svg";
import ActiveUsers_svg from "../../assets/image/activeusers.svg";

//Library
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify/unstyled";

function Dashboard() {
  const [state, setState] = useState([]);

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
      let token = localStorage.getItem("token");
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
      if (res.ok) {
        toast("Muvaffaqiyatli o'chirildi");
        setState(state.filter((item) => item.id !== id));
      } else {
        throw new Error("Beckend bilan muammo bo'ldi");
      }
    } catch (error) {
      toast(error);
    }
  }

  //   state.forEach((element) => {
  //     if (element.category) {
  //       console.log(element.category);
  //     }
  //   });
  return (
    <>
      <section className="flex flex-col w-full px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        <ToastContainer position="top-right"></ToastContainer>
        <div>
          <p className="text-[26px] sm:text-[30px] font-bold">Dashboard</p>
          <p className="text-sm sm:text-base font-normal text-[#6B7280] mt-2 mb-6 sm:mb-8">
            Welcome back! Here's an overview of your blog.
          </p>
        </div>
        <div className="grid w-full grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
          {/* 1 */}
          <div className=" flex item-wrapper p-6.5!  w-full  justify-between border-3 border-solid  border-[#F9F9F9] rounded-[12px]">
            <div className="left">
              <img src={TotalPosts_svg} alt="Total posts svg" />
              <h3 className="!mt-4 !mb-[6px] font-[700] font-bold text-[24px]">
                {state.length}
              </h3>
              <p className="font-normal text-[14px] text-[#6B7280]">
                Total Posts
              </p>
            </div>
            <div className="right">
              <p className="text-[#21C45D] text-[14px] font-medium">+12%</p>
            </div>
          </div>

          {/* 2 */}
          <div className=" flex item-wrapper p-6.5!  w-full justify-between border-3 border-solid  border-[#F9F9F9] rounded-[12px]">
            <div className="left">
              <img src={Categories_svg} alt="Total posts svg" />
              <h3 className="!mt-4 !mb-[6px] font-[700] font-bold text-[24px]">
                3
              </h3>
              <p className="font-normal text-[14px] text-[#6B7280]">
                Categories
              </p>
            </div>
            <div className="right">
              <p className="text-[#21C45D] text-[14px] font-medium">+2%</p>
            </div>
          </div>

          {/* 3 */}
          <div className=" flex item-wrapper p-6.5!  w-full  justify-between border-3 border-solid  border-[#F9F9F9] rounded-[12px]">
            <div className="left">
              <img src={TotalWievs_svg} alt="Total posts svg" />
              <h3 className="!mt-4 !mb-[6px] font-[700] font-bold text-[24px]">
                +12.5K
              </h3>
              <p className="font-normal text-[14px] text-[#6B7280]">
                Total Views
              </p>
            </div>
            <div className="right">
              <p className="text-[#21C45D] text-[14px] font-medium">+23%</p>
            </div>
          </div>
          {/* 4 */}
          <div className=" flex item-wrapper p-6.5!  w-full  justify-between border-3 border-solid  border-[#F9F9F9] rounded-xl">
            <div className="left">
              <img src={ActiveUsers_svg} alt="Total posts svg" />
              <h3 className="!mt-4 !mb-[6px] font-[700] font-bold text-[24px]">
                1.2K
              </h3>
              <p className="font-normal text-[14px] text-[#6B7280]">
                Active Users
              </p>
            </div>
            <div className="right">
              <p className="text-[#21C45D] text-[14px] font-medium">+8%</p>
            </div>
          </div>
        </div>

        {/* Recent Posts  */}
        <div className="w-full rounded-[12px] border border-[#E5E7EB] bg-white p-4 sm:p-6 mt-6 sm:mt-8">
          {/* Header */}
          <div className="mb-4 sm:mb-6">
            <h2 className="text-[18px] font-bold text-[#111827]">
              Recent Posts
            </h2>
            <p className="mt-1 text-[14px] text-[#6B7280]">
              Manage and monitor your latest content
            </p>
          </div>

          {/* Scroll konteyner: balandlik chegarasi + vertikal/gorizontal scroll */}
          <div className="max-h-[280px] overflow-y-auto overflow-x-auto rounded-[8px] border border-[#F3F4F6]">
            <table className="w-full min-w-[520px] border-collapse text-left">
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
                {state &&
                  state.map((item) => (
                    <tr key={item.id} className="hover:bg-[#FAFAFA]">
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
                            onClick={() => {
                              delPost(item.id);
                            }}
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
      </section>
    </>
  );
}
export default Dashboard;
