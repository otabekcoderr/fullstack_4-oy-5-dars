// picture
import Logo from "../../assets/image/Link.svg";
import Dashboard_svg from "../../assets/image/dashboard.svg";
import Posts_svg from "../../assets/image/posts.svg";
import CreatePosts_svg from "../../assets/image/createpost.svg";
import OffDashboard from "../../assets/image/black-dashboard.svg";
import OnCreatePost from "../../assets/image/on-create-post.svg";
import logoout from "../../assets/image/logaout.svg";
import onPosts from "../../assets/image/on-posts.svg";

// Library
import { NavLink } from "react-router-dom";
import { memo } from "react";
import { Link } from "react-router-dom";

const navItems = [
  {
    to: "/admin/dashboard",
    label: "Dashboard",
    icon: OffDashboard,
    activeIcon: Dashboard_svg, // agar ko'k/aktiv svg boshqa bo'lsa, o'shani qo'ying
  },
  {
    to: "/admin/adminpost",
    label: "Posts",
    icon: Posts_svg,
    activeIcon: onPosts,
  },
  {
    to: "/admin/createpost",
    label: "Create Post",
    icon: CreatePosts_svg,
    activeIcon: OnCreatePost,
  },
];

function AdminNavbar() {
  return (
    <nav>
      <div className="flex h-screen flex-col items-start !p-6 ">
        <div className="site-logo flex flex-col gap-1">
          <Link to="/">
            <img src={Logo} alt="site logo" />
          </Link>
          <p className="text-[14px] text-[rgba(107,114,128,1)] font-normal">
            Admin Panel
          </p>
        </div>

        <hr className="w-[256px] !mt-6 !mb-4" />

        <div className="menu flex flex-col h-[85vh] justify-between items-center">
          <div className="menu-items flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `cursor-pointer menu-item flex items-center gap-3 !py-3 !px-4 w-[230px] rounded-xl transition-colors ${
                    isActive
                      ? "bg-[rgba(67,70,239,0.12)] text-[#4346EF] font-medium"
                      : "text-black hover:bg-[rgba(67,70,239,0.1)]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <img
                      src={isActive ? item.activeIcon : item.icon}
                      alt={`${item.label} svg`}
                      className="w-5 h-5 "
                    />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Logout */}
          <div className="logout-div">
            <hr className="w-full !mb-[25px]" />
            <button
              type="button"
              className="flex items-center gap-3 !py-3 !px-4 w-57.5 rounded-xl cursor-pointer text-black hover:bg-gray-100"
            >
              <img src={logoout} alt="logout" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default memo(AdminNavbar);
