import { cn } from "@/lib/utils";
import {
  Briefcase,
  Calendar1,
  LayoutDashboard,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

type SidebarItem = {
  link: string;
  title: string;
  icon: LucideIcon;
};
const sidebar: SidebarItem[] = [
  {
    link: "/dashboard",
    title: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    link: "/personal-tasks",
    title: "Personal",
    icon: Briefcase,
  },
  {
    link: "/team-tasks",
    title: "Team",
    icon: Users,
  },
  {
    link: "/calendar",
    title: "Calendar",
    icon: Calendar1,
  },
];

const Sidebar = () => {
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <aside className="w-48 p-2 space-y-2 bg-card text-foreground flex flex-col rounded-md">
      <img src="/logo/momentum.svg" className="h-24 w-24 self-center" />
      {sidebar.map(({ link, title, icon: Icon }) => (
        <Link
          to={link}
          className={cn(
            "flex flex-row gap-2 rounded-md items-center p-2 hover:bg-primary dark:hover:bg-primary/20 dark:hover:text-primary",
            link.includes(pathname) && "dark:bg-primary/20 dark:text-primary"
          )}
        >
          <Icon className="h-4 w-4 mr-2" />
          {title}
        </Link>
      ))}
    </aside>
  );
};

export default Sidebar;
