import { Outlet } from "react-router-dom";
import Header from "./header";
import Sidebar from "./sidebar";

function Layout() {
  return (
    <div className="flex flex-col h-screen w-full">
      {/* Header at top */}
      <Header />

      {/* Sidebar + Content below header */}
      <div className="flex flex-1 h-full w-full bg-background gap-2 p-2">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
