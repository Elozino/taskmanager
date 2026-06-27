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
    <div className="w-64 h-[calc(100vh-64px)] bg-white border-r border-gray-200/50 sticky top-[64px] z-20">
      <div className="flex flex-col items-center justify-center mb-6 pt-5">
        <div className="relative">
          <img
            src={user?.profileImageUrl}
            alt="Profile Image"
            className="size-20 rounded-full bg-slate-200 object-cover"
          />
        </div>

        {user?.role === "admin" && (
          <div className="text-xs font-medium text-white bg-primary px-3 py-0.5 rounded mt-3">
            Admin
          </div>
        )}

        <h5 className="text-gray-950 font-medium mt-5">{user?.name}</h5>

        <p className="text-xs text-gray-500">{user?.email}</p>
      </div>

      {sideMenuData.map((menu, index) => (
        <button
          key={`${menu.value}-${index}`}
          className={`w-full flex items-center gap-4 text-[15px]
            ${
              activeMenu === menu.label
                ? "text-primary bg-linear-to-r from-blue-50/40 to-blue-100/50 border-r-3"
                : ""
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
