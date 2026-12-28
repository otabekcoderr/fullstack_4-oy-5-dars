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
import { NavLink, Link } from "react-router-dom";
import { memo, useState } from "react";

const navItems = [
  {
    to: "/admin/dashboard",
    label: "Dashboard",
    icon: OffDashboard,
    activeIcon: Dashboard_svg,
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
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full lg:w-[272px] shrink-0 border-b lg:border-b-0 lg:border-r border-[#E5E7EB] bg-white">
      {/* Mobile top bar */}
      <div className="flex items-center justify-between px-4 py-3 lg:hidden">
        <Link to="/" className="flex items-center gap-2">
          <img src={Logo} alt="site logo" className="h-7 w-auto" />
          <span className="text-[12px] text-[#6B7280] font-medium">Admin</span>
        </Link>
        <button
          type="button"
          aria-label="Toggle admin menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm font-medium text-[#111827] hover:bg-[#F9FAFB] cursor-pointer"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Sidebar (desktop always visible, mobile collapsible) */}
      <div
        className={`${
          menuOpen ? "flex" : "hidden"
        } lg:flex lg:h-screen lg:sticky lg:top-0 flex-col items-stretch p-4 lg:p-6 border-t border-[#E5E7EB] lg:border-t-0`}
      >
        <div className="site-logo hidden lg:flex flex-col gap-1">
          <Link to="/">
            <img src={Logo} alt="site logo" />
          </Link>
          <p className="text-[14px] text-[rgba(107,114,128,1)] font-normal">
            Admin Panel
          </p>
        </div>

        <hr className="hidden lg:block w-full !mt-6 !mb-4" />

        <div className="menu flex flex-col flex-1 justify-between gap-4">
          <div className="menu-items flex flex-col gap-2 w-full">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `cursor-pointer menu-item flex items-center gap-3 py-3 px-4 w-full rounded-xl transition-colors ${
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
                      className="w-5 h-5 shrink-0"
                    />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Logout */}
          <div className="logout-div w-full">
            <hr className="w-full mb-3 lg:mb-5" />
            <Link to="/auth">
              <button
                type="button"
                className="flex items-center gap-3 py-3 px-4 w-full rounded-xl cursor-pointer text-black hover:bg-gray-100"
                onClick={() => {
                  localStorage.clear();
                }}
              >
                <img src={logoout} alt="logout" className="w-5 h-5 shrink-0" />
                <span>Logout</span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default memo(AdminNavbar);
