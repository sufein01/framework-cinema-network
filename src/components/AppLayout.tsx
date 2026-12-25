import React from "react";
import { Sidebar } from "./Sidebar";

interface AppLayoutProps {
  active: "discover" | "scripts" | "opportunities" | "inbox" | "portfolio";
  children: React.ReactNode;
}

export function AppLayout({ active, children }: AppLayoutProps) {
  return (
    <div className="mx-auto flex max-w-[1440px] gap-10 px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <Sidebar active={active} />
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
