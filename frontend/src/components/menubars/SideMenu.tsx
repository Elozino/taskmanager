import { useAuthContext } from "@/context/AuthContext";
import { SIDE_MENU_DATA, USER_SIDE_MENU_DATA } from "@/data";
import { useEffect, useState } from "react";
import { IconType } from "react-icons";
import { useNavigate } from "react-router-dom";

interface MenuData {
  label: string;
  value: string;
  href: string;
  icon: IconType;
}
const SideMenu = ({ activeMenu }: { activeMenu: MenuData["label"] }) => {
  const { user, clearUser } = useAuthContext();
  const [sideMenuData, setSideMenuData] = useState<MenuData[]>([]);

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    clearUser();
    navigate("/login");
  };

  const handleMenuClick = (menu: MenuData) => {
    if (menu.value === "logout") {
      handleLogout();
      return;
    }
    navigate(menu.href);
  };

  useEffect(() => {
    if (user) {
      setSideMenuData(
        user?.role === "admin" ? SIDE_MENU_DATA : USER_SIDE_MENU_DATA,
      );
    }
  }, [user]);

  return (
    <div className="w-64 h-[calc(100vh-73px)] bg-white/90 backdrop-blur-xl border-r border-black/5 sticky top-[73px] z-20 overflow-y-auto transition-colors duration-300 dark:bg-[#10121b] dark:border-white/10">
      <div className="mx-4 mt-5 mb-6 rounded-lg bg-ink p-4 text-white shadow-xl shadow-black/10 dark:bg-white/[0.04] dark:border dark:border-white/10">
        <div className="flex flex-col items-center justify-center">
        <div className="relative">
          <img
            src={user?.profileImageUrl ?? "https://via.placeholder.com/150"}
            alt="Profile Image"
              className="size-20 rounded-full bg-white/10 object-cover ring-4 ring-primary/25"
          />
        </div>

        {user?.role === "admin" && (
            <div className="text-xs font-bold text-white bg-primary shadow-lg shadow-primary/30 px-3 py-0.5 rounded-full mt-3">
            Admin
          </div>
        )}

          <h5 className="text-white font-extrabold mt-5 text-center">{user?.name}</h5>

          <p className="text-xs text-white/45 text-center break-all">{user?.email}</p>
        </div>
      </div>

      {sideMenuData.map((menu, index) => (
        <button
          key={`${menu.value}-${index}`}
          className={`mx-3 w-[calc(100%-24px)] flex items-center gap-4 text-[15px] rounded-lg transition
            ${
              activeMenu === menu.label
                ? "text-ink bg-primary/10 border border-primary/20 shadow-sm shadow-primary/10 dark:text-white dark:bg-primary/20 dark:border-primary/40 dark:shadow-lg dark:shadow-primary/20"
                : "text-ink/60 hover:text-ink hover:bg-black/[0.03] dark:text-white/55 dark:hover:text-white dark:hover:bg-white/[0.06]"
            }
              py-3 px-6 mb-3 cursor-pointer
            `}
          onClick={() => handleMenuClick(menu)}
        >
          <menu.icon size={18} />
          {menu?.label}
        </button>
      ))}
    </div>
  );
};

export default SideMenu;
