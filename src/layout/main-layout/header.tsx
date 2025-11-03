import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  Ellipsis,
  Home,
  Bell,
  ChevronRight,
  ChevronLeft,
  Square,
  UserCircle2,
  Search,
} from "lucide-react";
import { useLogout } from "@/hooks/useAuth";

const Header: React.FC = () => {
  const [search, setSearch] = useState<string>("");
  const { mutateAsync: logout, isPending } = useLogout();
  const handleAction = (action: "minimize" | "maximize" | "close") => {
    window.electronAPI.controlWindow(action);
  };

  return (
    <header className="flex items-center justify-between px-4 py-2 bg-card text-white select-none [-webkit-app-region:drag] w-full">
      {/* LEFT SECTION */}
      <div className="flex items-center gap-2 [-webkit-app-region:no-drag]">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="text" size="lg">
              <Ellipsis className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Preferences</DropdownMenuItem>
            <DropdownMenuItem>About</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button variant="text" size="lg">
          <ChevronLeft className="h-7 w-7" />
        </Button>
        <Button variant="text" size="lg">
          <ChevronRight className="h-7 w-7" />
        </Button>
      </div>

      {/* CENTER SECTION */}
      <div className="flex items-center gap-2 [-webkit-app-region:no-drag]">
        <Button variant="ghost" className="rounded-full" size="lg">
          <Home className="h-6 w-6" />
        </Button>
        <div className="relative w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground" />
          <Input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-11 rounded-full"
          />
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-3 [-webkit-app-region:no-drag]">
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="text" size="lg">
              <UserCircle2 className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem onClick={() => logout()}>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Window Controls */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="lg"
            onClick={() => handleAction("minimize")}
          >
            <span className="text-md leading-none">—</span>
          </Button>
          <Button
            variant="ghost"
            size="lg"
            onClick={() => handleAction("maximize")}
          >
            <Square />
          </Button>
          <Button
            variant="ghost"
            size="lg"
            color="destructive"
            onClick={() => handleAction("close")}
          >
            ✕
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
