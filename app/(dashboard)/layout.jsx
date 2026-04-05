"use client";
import { useEffect } from "react";
import { Sidebar }  from "@/components/layout/Sidebar";
import { Topbar }   from "@/components/layout/Topbar";
import { AiAssistantWidget } from "@/components/dashboard/AiAssistantWidget";
import { useFinanceStore } from "@/lib/store/financeStore";

export default function DashboardLayout({ children }) {
  const theme = useFinanceStore((s) => s.theme);

  // Sync theme class on mount and change
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "var(--bg)" }}>
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 h-full relative">
        <Topbar />
        <main className="flex-1 overflow-y-auto overflow-x-hidden transition-all duration-500 custom-scrollbar overscroll-none">
          {children}
        </main>
      </div>
      <AiAssistantWidget />
    </div>
  );
}
