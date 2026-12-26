"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BookOpen,
  CheckSquare,
  Cpu,
  Database,
  FileCode2,
  Globe2,
  LayoutDashboard,
  Lock,
  Menu,
  Presentation,
  Settings,
  Shield,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { SYNTHETIC_ORGS } from "@/data/orgs";
import { useCompliance } from "@/lib/store";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "Core Platform",
    items: [
      { label: "Control Tower", href: "/", icon: LayoutDashboard },
      { label: "Demo User Workspace", href: "/demo-user", icon: Users, badge: "F1-F7" },
      { label: "Demo Admin Queue", href: "/demo-admin", icon: UserCheck, badge: "F4/F8" },
      { label: "Admin Console", href: "/admin", icon: Settings },
      { label: "Audit Ledger", href: "/audit", icon: Activity, badge: "SHA-256" },
    ],
  },
  {
    title: "Architecture & Trust",
    items: [
      { label: "Multi-Agent Arch", href: "/architecture", icon: Cpu },
      { label: "Data & Sovereignty", href: "/data", icon: Database },
      { label: "Security & AI Safety", href: "/security", icon: Lock },
    ],
  },
  {
    title: "Executive Deliverables",
    items: [
      { label: "Feature Claims", href: "/features", icon: CheckSquare, badge: "10" },
      { label: "Pitch Deck ($100M)", href: "/pitchdeck", icon: TrendingUp },
      { label: "Presentation Slides", href: "/presentation", icon: Presentation },
      { label: "Documentation", href: "/documentation", icon: BookOpen },
      { label: "Master Prompt", href: "/prompt", icon: FileCode2 },
    ],
  },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { activeOrg, switchOrg, state } = useCompliance();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAdminRoute =
    pathname === "/demo-admin" || pathname === "/admin" || pathname === "/audit";

  const pendingApprovals =
    state.policies.filter(
      (p) => p.orgId === activeOrg.id && p.status === "DRAFT_PENDING_APPROVAL"
    ).length +
    state.driftEvents.filter(
      (d) => d.orgId === activeOrg.id && d.status === "OPEN_PENDING_SIGNOFF"
    ).length;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/documentation" && pathname === "/docs") return true;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="min-h-screen flex bg-[#060911] text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-800/80 bg-[#080d1a] z-30">
        <div className="h-16 px-4 flex items-center gap-2.5 border-b border-slate-800/80">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-emerald-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <ShieldCheck className="w-5 h-5 text-slate-950" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-tight text-white group-hover:text-cyan-300 transition">
                ComplianceShield <span className="text-cyan-400">AI</span>
              </div>
              <div className="text-[10px] font-medium uppercase tracking-widest text-slate-400">
                SMB GRC Copilot
              </div>
            </div>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.title}>
              <div className="px-2.5 mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                {group.title}
              </div>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  const showPending =
                    item.href === "/demo-admin" && pendingApprovals > 0;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[13px] font-medium transition ${
                        active
                          ? "bg-cyan-500/15 text-cyan-200 border border-cyan-500/30"
                          : "text-slate-300 hover:bg-slate-800/60 hover:text-white border border-transparent"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            active ? "text-cyan-400" : "text-slate-400"
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {showPending ? (
                        <span className="rounded-full bg-amber-500/20 border border-amber-500/40 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                          {pendingApprovals}
                        </span>
                      ) : item.badge ? (
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[9px] font-semibold text-slate-400">
                          {item.badge}
                        </span>
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-slate-800/80 space-y-2">
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
              <Shield className="w-3 h-3" />
              Public Demo · No Login Wall
            </div>
            <div className="mt-0.5 text-[11px] text-slate-400">
              100% <strong className="text-slate-200">SYNTHETIC DEMO DATA</strong> · Zero API keys
            </div>
          </div>
          <div className="text-[10px] text-slate-500 px-1 flex items-center justify-between">
            <span>Residency: {state.settings.dataResidency}</span>
            <Link href="/docs" className="text-cyan-400 hover:underline">
              /docs
            </Link>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-[#080d1a] border-r border-slate-800 flex flex-col h-full z-10">
            <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-emerald-500 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-slate-950" />
                </div>
                <span className="text-sm font-bold text-white">
                  ComplianceShield AI
                </span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
              {NAV_GROUPS.map((group) => (
                <div key={group.title}>
                  <div className="px-2.5 mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                    {group.title}
                  </div>
                  <div className="space-y-0.5">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const active = isActive(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center justify-between px-2.5 py-2 rounded-lg text-sm font-medium ${
                            active
                              ? "bg-cyan-500/15 text-cyan-200 border border-cyan-500/30"
                              : "text-slate-300 hover:bg-slate-800/60"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon className="w-4 h-4 text-slate-400" />
                            {item.label}
                          </span>
                          {item.badge && (
                            <span className="text-[10px] text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 h-16 bg-[#060911]/90 backdrop-blur-md border-b border-slate-800/80 px-4 lg:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-300 hover:bg-slate-800 border border-slate-800"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-[11px] font-semibold text-amber-300 shrink-0">
              <span>SYNTHETIC DEMO DATA</span>
            </div>

            {/* Region / Org Switcher */}
            <div className="flex items-center gap-1.5 min-w-0">
              <Globe2 className="w-4 h-4 text-cyan-400 shrink-0 hidden sm:block" />
              <div className="flex items-center rounded-lg bg-slate-900 border border-slate-800 p-0.5">
                {SYNTHETIC_ORGS.map((org) => {
                  const selected = org.id === activeOrg.id;
                  return (
                    <button
                      key={org.id}
                      onClick={() => switchOrg(org.id)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium transition whitespace-nowrap ${
                        selected
                          ? "bg-cyan-500/20 text-cyan-200 border border-cyan-500/30"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                      title={`${org.name} — ${org.sector}`}
                    >
                      {org.regionKey}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Active Persona Switcher */}
            <div className="hidden md:flex items-center rounded-lg bg-slate-900 border border-slate-800 p-0.5 text-xs">
              <Link
                href="/demo-user"
                className={`px-2.5 py-1 rounded-md font-medium transition ${
                  !isAdminRoute
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Demo User
              </Link>
              <Link
                href="/demo-admin"
                className={`px-2.5 py-1 rounded-md font-medium transition flex items-center gap-1 ${
                  isAdminRoute
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Demo Admin
                {pendingApprovals > 0 && (
                  <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-slate-950 px-1">
                    {pendingApprovals}
                  </span>
                )}
              </Link>
            </div>
            <Link
              href="/features"
              className="px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-900/70 text-xs font-medium text-slate-200 hover:border-cyan-500/40 hover:text-cyan-200 transition hidden sm:inline-flex"
            >
              F1–F10
            </Link>
          </div>
        </header>

        {/* Main Page Content */}
        <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 lg:px-8 py-6 lg:py-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-800/80 px-4 lg:px-8 py-5 text-xs text-slate-400">
          <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="font-semibold text-slate-200">ComplianceShield AI</span>{" "}
              — SMB Cybersecurity Compliance Copilot · Covering SOC 2, ISO 27001:2022, GDPR, HIPAA, CMMC 2.0, Cyber Insurance & BD Local Pack (PDPA 2026 & BB ICT v4.0).
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/features" className="hover:text-cyan-300">Features</Link>
              <Link href="/architecture" className="hover:text-cyan-300">Architecture</Link>
              <Link href="/security" className="hover:text-cyan-300">Security</Link>
              <Link href="/data" className="hover:text-cyan-300">Data</Link>
              <Link href="/docs" className="hover:text-cyan-300">Docs</Link>
              <Link href="/pitchdeck" className="hover:text-cyan-300">Pitch Deck</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
