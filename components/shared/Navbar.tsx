"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Wallet,
  Bell,
  CheckCircle2,
  Menu,
  X,
  LayoutDashboard,
  Home,
  Clock,
  GitFork,
  FileSpreadsheet,
  Zap,
  ShieldCheck,
  LogOut,
  ChevronDown,
  RefreshCw,
  Headphones,
  Building2,
  FileText,
} from "lucide-react";
import {
  getAuthSession,
  logout,
  setAuthSession,
  USER_ACCOUNT,
  DEVELOPER_ACCOUNT,
  ADMIN_ACCOUNT,
  DUMMY_ACCOUNTS,
  AuthSession,
} from "@/lib/auth";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [session, setSession] = useState<AuthSession>(USER_ACCOUNT);
  const profileRef = useRef<HTMLDivElement>(null);

  // Sync auth session state
  useEffect(() => {
    setMounted(true);
    setSession(getAuthSession());
    const onAuthChanged = () => setSession(getAuthSession());
    window.addEventListener("auth-changed", onAuthChanged);
    return () => window.removeEventListener("auth-changed", onAuthChanged);
  }, []);

  // Close profile dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentSession = mounted ? session : USER_ACCOUNT;
  const isAdmin = currentSession.role === "ADMIN";
  const isDeveloper = currentSession.role === "DEVELOPER";

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    setMobileMenuOpen(false);
    router.push("/login");
  };

  const handleSwitchRole = () => {
    const nextSession = isAdmin
      ? DEVELOPER_ACCOUNT
      : isDeveloper
      ? USER_ACCOUNT
      : ADMIN_ACCOUNT;
    setAuthSession(nextSession);
    setProfileOpen(false);
    router.push(nextSession.role === "ADMIN" ? "/approvals" : nextSession.role === "DEVELOPER" ? "/properties" : "/dashboard");
  };

  const navLinks = isAdmin
    ? [
        { href: "/approvals", label: "Dashboard Admin", icon: ShieldCheck },
        { href: "/support-tickets", label: "Tiket CS", icon: Headphones },
        { href: "/properties", label: "Verifikasi Unit", icon: Building2 },
        { href: "/coretax", label: "Pajak CoreTax", icon: FileText },
        { href: "/catalog", label: "Katalog Properti", icon: Home },
      ]
    : isDeveloper
    ? [
        { href: "/dashboard", label: "Dashboard Developer", icon: LayoutDashboard },
        { href: "/properties", label: "Proyek & Unit", icon: Building2 },
        { href: "/listing/prop-slk-b3-12/siteplan/builder", label: "Siteplan Studio", icon: ShieldCheck },
        { href: "/catalog", label: "Katalog Publik", icon: Home },
        { href: "/transactions/trx-88129", label: "Progres Pembeli", icon: Clock },
      ]
    : [
        { href: "/dashboard", label: "Dashboard User", icon: LayoutDashboard },
        { href: "/catalog", label: "Katalog Properti", icon: Home },
        { href: "/transactions/trx-88129", label: "Progres KPR", icon: Clock },
        { href: "/referral", label: "Pohon Komisi", icon: GitFork },
        { href: "/wallet", label: "Buku Besar", icon: FileSpreadsheet },
        { href: "/upgrade", label: "Lisensi Agency", icon: Zap },
      ];

  return (
    <header suppressHydrationWarning className="sticky top-0 left-0 w-full max-w-full z-50 bg-white border-b border-[#E2E8F0]">
      <div className="h-14 w-full max-w-[1440px] mx-auto px-4 md:px-6 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <Link href="/" className="flex items-center gap-2.5">
            <div className={`w-7 h-7 rounded-md text-white flex items-center justify-center font-bold text-xs shadow-xs ${isAdmin ? "bg-[#0F172A]" : "bg-[#005CE6]"}`}>
              RK
            </div>
            <span className="text-sm font-bold text-[#0F172A] tracking-tight">
              RoomaKita<span className="text-[#005CE6]">.id</span>
            </span>
          </Link>
          <span className={`hidden sm:inline-block text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${
            isAdmin
              ? "bg-[#0F172A] text-white border-[#0F172A]"
              : isDeveloper
              ? "bg-[#F8FAFC] text-[#005CE6] border-[#005CE6]/30"
              : "bg-[#F8FAFC] text-[#005CE6] border-[#E2E8F0]"
          }`}>
            {isAdmin ? "Admin Portal" : isDeveloper ? "Developer Portal" : "User Portal"}
          </span>
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1 shrink-0">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/dashboard" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors select-none whitespace-nowrap shrink-0",
                  isActive
                    ? "bg-[#F1F5F9] text-[#0F172A] border border-[#E2E8F0]"
                    : "text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Actions, Balance & Profile */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Quick Auth Links */}
          <div className="flex items-center gap-1.5 mr-1">
            <Link
              href="/login"
              className="px-2.5 py-1 rounded-md text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC] border border-[#E2E8F0] transition-colors"
            >
              Masuk
            </Link>
            <Link
              href="/register"
              className="px-2.5 py-1 rounded-md text-xs font-bold text-white bg-[#005CE6] hover:bg-[#0047B3] shadow-2xs transition-colors"
            >
              Daftar
            </Link>
          </div>

          {/* Wallet Balance Tag for Users */}
          {!isAdmin && !isDeveloper && (
            <Link
              href="/wallet"
              className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] hover:border-[#005CE6] transition-colors whitespace-nowrap shrink-0"
            >
              <Wallet className="w-3.5 h-3.5 text-[#005CE6]" />
              <span className="text-xs font-bold num-tabular">Rp 18.450.000</span>
            </Link>
          )}

          {/* Profile Dropdown Menu */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 p-1 rounded-md hover:bg-[#F8FAFC] transition-colors border border-transparent hover:border-[#E2E8F0] cursor-pointer"
            >
              <div className={`w-7 h-7 rounded-md font-bold text-xs flex items-center justify-center border ${
                isAdmin
                  ? "bg-[#0F172A] text-white border-[#0F172A]"
                  : "bg-[#F8FAFC] text-[#005CE6] border-[#005CE6]/30"
              }`}>
                {isAdmin ? "AD" : isDeveloper ? "DV" : "US"}
              </div>
              <div className="hidden 2xl:flex flex-col text-left">
                <span className="text-xs font-bold text-[#0F172A] leading-tight line-clamp-1 max-w-[120px]">
                  {currentSession.fullName}
                </span>
                <span className={`text-[9px] font-bold uppercase ${isAdmin ? "text-[#0F172A]" : "text-[#005CE6]"}`}>
                  {isAdmin ? "Admin" : isDeveloper ? "Developer" : "Customer"}
                </span>
              </div>
              <ChevronDown className="w-3 h-3 text-[#64748B]" />
            </button>

            {/* Dropdown Card */}
            {profileOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-[#E2E8F0] rounded-lg shadow-lg py-2 z-50 flex flex-col gap-1 select-none">
                {/* User Info Header */}
                <div className="px-3.5 py-2.5 border-b border-[#E2E8F0] flex flex-col gap-1 bg-[#F8FAFC]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#0F172A]">{currentSession.fullName}</span>
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase ${
                      isAdmin ? "bg-[#0F172A] text-white border-[#0F172A]" : "bg-[#F8FAFC] text-[#005CE6] border-[#E2E8F0]"
                    }`}>
                      {currentSession.role}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#64748B] truncate">{currentSession.email}</span>
                </div>

                {/* Direct Dashboard Link */}
                <div className="px-2 py-1 flex flex-col gap-0.5">
                  <Link
                    href={isAdmin ? "/approvals" : isDeveloper ? "/properties" : "/dashboard"}
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] transition-colors"
                  >
                    {isAdmin ? <ShieldCheck className="w-4 h-4 text-[#0F172A]" /> : <LayoutDashboard className="w-4 h-4 text-[#005CE6]" />}
                    {isAdmin ? "Dashboard Admin" : isDeveloper ? "Dashboard Developer" : "Dashboard Customer"}
                  </Link>
                </div>

                {/* Dummy Accounts Switcher */}
                <div className="px-2 py-1.5 border-t border-[#E2E8F0] flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider px-1">
                    Ganti Akun Demo
                  </span>
                  <div className="flex flex-col gap-0.5">
                    {DUMMY_ACCOUNTS.map((acc) => {
                      const isCurrent = acc.salokaId === currentSession.salokaId;
                      return (
                        <button
                          key={acc.salokaId}
                          type="button"
                          onClick={() => {
                            setAuthSession(acc);
                            setProfileOpen(false);
                            router.push(acc.role === "ADMIN" ? "/approvals" : acc.role === "DEVELOPER" ? "/properties" : "/dashboard");
                          }}
                          className={`flex items-center justify-between px-2 py-1 rounded text-xs transition-colors cursor-pointer text-left ${
                            isCurrent
                              ? "bg-[#F8FAFC] font-bold text-[#005CE6]"
                              : "hover:bg-[#F8FAFC] text-[#64748B] hover:text-[#0F172A]"
                          }`}
                        >
                          <span className="truncate max-w-[140px]">{acc.fullName}</span>
                          <span
                            className={`text-[8.5px] font-extrabold px-1 rounded uppercase ${
                              acc.role === "ADMIN"
                                ? "bg-[#0F172A] text-white"
                                : "bg-[#F8FAFC] text-[#005CE6]"
                            }`}
                          >
                            {acc.role}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Login & Register Direct Links */}
                <div className="px-2 py-1 border-t border-[#E2E8F0] flex flex-col gap-0.5">
                  <Link
                    href="/login"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] transition-colors"
                  >
                    <span>Masuk Akun Lain</span>
                    <span className="text-[10px] text-[#0099E5] font-bold">/login</span>
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] transition-colors"
                  >
                    <span>Daftar Akun Baru</span>
                    <span className="text-[10px] text-emerald-600 font-bold">/register</span>
                  </Link>
                </div>

                {/* Logout Button */}
                <div className="px-2 pt-1 border-t border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-md text-xs font-bold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 text-red-600" />
                    Keluar dari Akun (Logout)
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-md border border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A] transition-colors xl:hidden cursor-pointer shrink-0"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-[#E2E8F0] bg-white px-4 py-4 flex flex-col gap-3 shadow-md max-h-[calc(100vh-56px)] overflow-y-auto">
          {/* User info */}
          <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-[#0F172A] block">{currentSession.fullName}</span>
              <span className="text-[11px] text-[#64748B]">@{currentSession.salokaId} &bull; Role: {currentSession.role}</span>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="px-2.5 py-1 rounded bg-red-50 text-red-600 border border-red-200 text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>

          {/* Nav links */}
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md text-xs font-semibold",
                    isActive ? "bg-[#0099E5] text-white" : "text-[#0F172A] hover:bg-[#F8FAFC]"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Quick Mobile Auth Links */}
          <div className="pt-2 border-t border-[#E2E8F0] grid grid-cols-2 gap-2">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-center rounded-md border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
            >
              Halaman Masuk
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-center rounded-md bg-[#0099E5] text-white text-xs font-bold hover:bg-[#0084C7]"
            >
              Daftar Baru
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
