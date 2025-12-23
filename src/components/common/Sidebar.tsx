"use client";

import { cn } from "@/lib/utils";
import { ArrowLeftCircle, ArrowRightCircle, Home, Settings, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState<boolean>(false);

  return (
    <aside
      className={`
        hidden border-r bg-white p-4 md:flex flex-col transition-all duration-300
        ${collapsed ? "w-20" : "w-64"}
      `}
    >
      {/* Header */}
      <div
        className={cn(
          "flex items-center",
          collapsed ? "justify-center" : "justify-between"
        )}
      >
        {!collapsed && (
          <h1 className="text-xl font-semibold whitespace-nowrap">Admin Panel</h1>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 text-gray-600 hover:text-gray-900 cursor-pointer"
        >
          {collapsed ? <ArrowRightCircle /> : <ArrowLeftCircle />}
        </button>
      </div>

      {/* Menu */}
      <nav className="mt-6 space-y-2">
        <SidebarItem
          href="/"
          icon={<Home className="h-5 w-5" />}
          label="Dashboard"
          collapsed={collapsed}
        />

        <SidebarItem
          href="/users"
          icon={<Users className="h-5 w-5" />}
          label="Users"
          collapsed={collapsed}
        />

        <SidebarItem
          href="/settings"
          icon={<Settings className="h-5 w-5" />}
          label="Settings"
          collapsed={collapsed}
        />
      </nav>
    </aside>
  );
};

export default Sidebar;

const SidebarItem = ({
  href,
  icon,
  label,
  collapsed,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  collapsed: boolean;
}) => {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(href + "/");

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center rounded-lg p-2 transition-colors",
        isActive
          ? "bg-gray-100 text-gray-900 font-medium"
          : "text-gray-700 hover:bg-gray-100"
      )}
    >
      <div className="w-6 h-6 flex items-center justify-center">{icon}</div>

      <div
        className={cn(
          "overflow-hidden transition-all duration-300",
          collapsed ? "w-0 opacity-0 ml-0" : "w-32 opacity-100 ml-3"
        )}
      >
        <span className="text-sm">{label}</span>
      </div>
    </Link>
  );
};
