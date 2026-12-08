
import { NavLink } from "react-router-dom";
import {
  Activity,
  Bot,
  Cpu,
  LayoutDashboard,
  Settings,
  Users,
  Zap,
} from "lucide-react";

const navigation = [
  { name: "Overview", path: "/", icon: LayoutDashboard },
  { name: "Engineers", path: "/engineers", icon: Users },
  { name: "AI Models", path: "/models", icon: Cpu },
  { name: "Usage Analytics", path: "/usage", icon: Activity },
  { name: "AI Assistant", path: "/assistant", icon: Bot },
];

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-[#E2E8F0] bg-white px-5 py-6 text-[#334155]">

      {/* Logo */}
      <div className="mb-10 flex items-center gap-3 px-1">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-md shadow-blue-200">
          <Zap size={22} fill="currentColor" />
        </div>

        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[#14213D]">
            PromptPulse
          </h1>
          <p className="text-xs font-medium text-[#94A3B8]">
            AI Usage Monitoring
          </p>
        </div>
      </div>

      {/* Navigation */}
      <p className="mb-4 px-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
        Workspace
      </p>

      <nav className="flex flex-1 flex-col gap-1.5">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-[#EFF6FF] text-[#2563EB]"
                    : "text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#1E40AF]"
                }`
              }
            >
              <Icon
                size={19}
                strokeWidth={2}
                className="transition-transform duration-200 group-hover:scale-105"
              />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      {/* Settings */}
      <div className="border-t border-[#E2E8F0] pt-5">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200 ${
              isActive
                ? "bg-[#EFF6FF] text-[#2563EB]"
                : "text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#1E40AF]"
            }`
          }
        >
          <Settings size={19} />
          Settings
        </NavLink>

        {/* Version */}
        <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-[#2563EB]" />
            <p className="text-sm font-bold text-[#14213D]">
              PromptPulse
            </p>
          </div>

          <p className="mt-1 pl-4 text-xs font-medium text-[#94A3B8]">
            Version 1.0.0
          </p>
        </div>
      </div>
    </aside>
  );
}
