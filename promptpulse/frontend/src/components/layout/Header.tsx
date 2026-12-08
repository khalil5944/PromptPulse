
import { Bell, Search } from "lucide-react";
import { useLocation } from "react-router-dom";

const pageTitles: Record<string, string> = {
  "/": "Overview",
  "/engineers": "Engineers",
  "/models": "AI Models",
  "/usage": "Usage Analytics",
  "/assistant": "AI Assistant",
  "/settings": "Settings",
};

export default function Header() {
  const location = useLocation();

  const title = pageTitles[location.pathname] ?? "PromptPulse";

  return (
    <header className="flex h-20 shrink-0 items-center justify-between border-b border-[#E2E8F0] bg-white px-6 lg:px-8">

      {/* Page title */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-[#14213D]">
          {title}
        </h2>

        <p className="mt-1 text-xs font-medium text-[#94A3B8]">
          Welcome back to PromptPulse
        </p>
      </div>

      {/* Header actions */}
      <div className="flex items-center gap-3 lg:gap-5">

        {/* Search */}
        <div className="hidden items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 transition-all duration-200 focus-within:border-[#93C5FD] focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100 sm:flex">
          <Search size={17} className="text-[#94A3B8]" />

          <input
            type="text"
            placeholder="Search anything..."
            className="w-40 bg-transparent text-sm font-medium text-[#334155] outline-none placeholder:text-[#94A3B8] lg:w-48"
          />
        </div>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-xl border border-transparent p-2.5 text-[#64748B] transition-all duration-200 hover:border-[#DBEAFE] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
        >
          <Bell size={20} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#2563EB]" />
        </button>

        {/* Administrator profile */}
        <div className="flex items-center gap-3 border-l border-[#E2E8F0] pl-4 lg:pl-5">

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DBEAFE] text-sm font-bold text-[#2563EB] ring-2 ring-[#EFF6FF]">
            K
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-bold text-[#14213D]">
              Administrator
            </p>

            <p className="mt-0.5 text-xs font-medium text-[#94A3B8]">
              Admin
            </p>
          </div>
        </div>

      </div>
    </header>
  );
}
