import { LuClipboardCheck, LuLayoutDashboard, LuLogOut, LuSettings, LuSquarePlus, LuUser } from "react-icons/lu";

export const STATUS_DATA = [
  { label: "Pending", value: "Pending" },
  { label: "In Progress", value: "In Progress" },
  { label: "Completed", value: "Completed" },
];

export const PRIORITY_DATA = [
  { label: "Low", value: "Low" },
  { label: "Medium", value: "Medium" },
  { label: "High", value: "High" },
];

export const SIDE_MENU_DATA = [
  { label: "Dashboard", value: "dashboard", href: "/admin/dashboard", icon: LuLayoutDashboard },
  { label: "Manage Tasks", value: "manage-tasks", href: "/admin/tasks", icon: LuClipboardCheck },
  { label: "Create Task", value: "create-task", href: "/admin/create-task", icon: LuSquarePlus },
  {label: "Team Member", value: "team-member", href: "/admin/users", icon: LuUser},
  {label: "Profile", value: "profile", href: "/admin/profile", icon: LuSettings},
  {label: "Logout", value: "logout", href: "/logout", icon: LuLogOut},
];

export const USER_SIDE_MENU_DATA = [
  { label: "Dashboard", value: "dashboard", href: "/user/dashboard", icon: LuLayoutDashboard },
  { label: "My Tasks", value: "my-tasks", href: "/user/my-tasks", icon: LuClipboardCheck },
  {label: "Profile", value: "profile", href: "/user/profile", icon: LuSettings},
  {label: "Logout", value: "logout", href: "/logout", icon: LuLogOut},
]
