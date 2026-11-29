"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Home,
  Clock,
  GitFork,
  Wallet,
  Zap,
  ShieldCheck,
  Building2,
  FileText,
  Headphones,
  LogOut,
  RefreshCw,
} from "lucide-react";
import {
  getAuthSession,
  logout,
  setAuthSession,
  USER_ACCOUNT,
  DEVELOPER_ACCOUNT,
  ADMIN_ACCOUNT,
  AuthSession,
} from "@/lib/auth";

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [session, setSession] = useState<AuthSession>(USER_ACCOUNT);

  useEffect(() => {
    setMounted(true);
    setSession(getAuthSession());
    const onAuthChanged = () => setSession(getAuthSession());
    window.addEventListener("auth-changed", onAuthChanged);
    return () => window.removeEventListener("auth-changed", onAuthChanged);
  }, []);

  const currentSession = mounted ? session : USER_ACCOUNT;
  const isAdmin = currentSession.role === "ADMIN";
  const isDeveloper = currentSession.role === "DEVELOPER";

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const handleSwitchRole = () => {
    const nextSession = isAdmin
      ? DEVELOPER_ACCOUNT
      : isDeveloper
      ? USER_ACCOUNT
      : ADMIN_ACCOUNT;
    setAuthSession(nextSession);
    router.push(nextSession.role === "ADMIN" ? "/approvals" : nextSession.role === "DEVELOPER" ? "/properties" : "/dashboard");
  };

  const userLinks = [
    { href: "/dashboard", label: "Dashboard Utama", icon: LayoutDashboard },
    { href: "/catalog", label: "Katalog Properti", icon: Home },
    { href: "/transactions/trx-88129", label: "Pelacakan 8 Tahap", icon: Clock },
    { href: "/referral", label: "Pohon Komisi 5-Level", icon: GitFork },
    { href: "/wallet", label: "Buku Besar & Pajak", icon: Wallet },
    { href: "/upgrade", label: "Upgrade Kemitraan", icon: Zap },
  ];

  const developerLinks = [
    { href: "/dashboard", label: "Dashboard Developer", icon: LayoutDashboard },
    { href: "/properties", label: "Proyek & Unit Milik", icon: Building2 },
    { href: "/listing/prop-slk-b3-12/siteplan/builder", label: "Siteplan Studio", icon: ShieldCheck },
    { href: "/catalog", label: "Katalog Publik", icon: Home },
    { href: "/transactions/trx-88129", label: "Progres Pembeli", icon: Clock },
  ];

  const adminLinks = [
    { href: "/approvals", label: "Dashboard Approval", icon: ShieldCheck },
    { href: "/support-tickets", label: "Tiket CS Service", icon: Headphones },
    { href: "/properties", label: "Verifikasi Unit", icon: Building2 },
    { href: "/coretax", label: "Rekap Pajak CoreTax", icon: FileText },
    { href: "/catalog", label: "Katalog Properti", icon: Home },
  ];

  const activeLinks = isAdmin ? adminLinks : isDeveloper ? developerLinks : userLinks;

  return (
    <aside suppressHydrationWarning className="w-60 bg-white border-r border-[#E2E8F0] min-h-[calc(100vh-56px)] p-3.5 flex flex-col justify-between shrink-0 hidden lg:flex">
      <div className="flex flex-col gap-4">
        {/* Portal Section Label */}
        <div>
          <div className="flex items-center justify-between px-2.5 mb-2">
            <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">
              {isAdmin ? "Panel Admin" : isDeveloper ? "Portal Developer" : "Portal Konsumen"}
            </span>
            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase ${
              isAdmin
                ? "bg-[#0F172A] text-white border-[#0F172A]"
                : isDeveloper
                ? "bg-[#F8FAFC] text-[#005CE6] border-[#005CE6]/30"
                : "bg-[#F8FAFC] text-[#005CE6] border-[#E2E8F0]"
            }`}>
              {currentSession.role}
            </span>
          </div>

          <nav className="flex flex-col gap-0.5">
            {activeLinks.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href ||
                (item.href !== "/dashboard" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2.5 px-2.5 py-2 rounded-md text-xs font-medium transition-colors",
                    isActive
                      ? "bg-[#F8FAFC] text-[#005CE6] font-bold border border-[#005CE6]/20"
                      : "text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]"
                  )}
                >
                  <Icon className={cn("w-4 h-4", isActive ? "text-[#005CE6]" : "text-[#64748B]")} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Switch to other role quick button */}
        <div className="pt-2 border-t border-[#E2E8F0]">
          <button
            type="button"
            onClick={handleSwitchRole}
            className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-[11px] font-semibold text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A] border border-dashed border-[#CBD5E1] transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-1.5">
              <RefreshCw className="w-3 h-3 text-[#005CE6]" />
              Beralih ke {isAdmin ? "Developer" : isDeveloper ? "Customer" : "Admin"}
            </span>
            <span className="text-[9px] text-[#94A3B8]">Switch</span>
          </button>
        </div>
      </div>

      {/* User Info & Logout Footer Card */}
      <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-[#0F172A] line-clamp-1">{currentSession.fullName}</span>
            <span className="text-[10px] text-[#64748B]">@{currentSession.salokaId}</span>
          </div>
          <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded border uppercase ${
            isAdmin ? "bg-[#0F172A] text-white border-[#0F172A]" : "bg-[#F8FAFC] text-[#005CE6] border-[#E2E8F0]"
          }`}>
            {currentSession.role}
          </span>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md bg-white hover:bg-red-50 text-red-600 border border-red-200 text-xs font-bold transition-colors cursor-pointer shadow-2xs"
        >
          <LogOut className="w-3.5 h-3.5" />
          Keluar (Logout)
        </button>
      </div>
    </aside>
  );
}
