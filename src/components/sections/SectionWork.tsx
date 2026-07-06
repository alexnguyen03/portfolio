"use client";

import SectionHeading from "@/components/SectionHeading";

const projects = [
  {
    href: "https://zentro-ide.com",
    cat: "Personal · Developer Tool · 2026",
    name: "Zentro — SQL IDE",
    desc: "A developer productivity platform that reimagines how engineering teams interact with databases. Defined product vision, system architecture, and UX to create a unified workspace for database operations — extensible through plugins and designed to evolve with different database ecosystems.",
    tags: ["Product Design", "System Architecture", "TypeScript"],
    delay: "rd1",
  },
  {
    href: "#",
    cat: "Trung Son Alpha · Enterprise · 2024–2026",
    name: "Budget Control System",
    desc: "Enterprise budget management platform controlling departmental spending and approval workflows. Supports budget planning by Cost Center and Sub Account, manages Payment Requests, Invoices, Advance Settlements and CapEx with real-time over-budget alerts before approval.",
    tags: [".NET 8", "Blazor WebAssembly", "EF Core", "SignalR", "SQL Server", "Ant Design Blazor"],
    delay: "rd2",
  },
  {
    href: "#",
    cat: "Trung Son Alpha · Pharma · 2024–2026",
    name: "Order Management System",
    desc: "Internal OMS for a pharmaceutical enterprise digitalizing procurement workflows — Purchase Orders, Store Orders, inventory management, multi-level approvals, promotion programs, RBAC, multi-tenancy, HRM integration, and Excel/PDF import-export capabilities.",
    tags: [".NET 8", "Blazor Server", "EF Core", "MudBlazor", "Quartz.NET", "Dapper"],
    delay: "rd3",
  },
  {
    href: "#",
    cat: "Trung Son Alpha · Pharma · 2024–2026",
    name: "Payment Gateway",
    desc: "Internal payment platform integrating multiple payment providers and banking systems for pharmaceutical enterprise operations. Handles transaction processing, reconciliation, and reporting across payment channels with audit trail and compliance requirements.",
    tags: [".NET 8", "ASP.NET Core", "EF Core", "SQL Server", "Docker"],
    delay: "rd3",
  },
  {
    href: "#",
    cat: "Trung Son Alpha · Retail · 2025–2026",
    name: "Point of Sale (POS) System",
    desc: "Cross-platform POS system for retail — sales transactions, inventory management, customer management, and sales reporting. Scalable microservices architecture with a desktop application built in Tauri for native experience across Windows, macOS, and Linux.",
    tags: ["Java", "Quarkus", "Microservices", "Hibernate", "PostgreSQL", "Tauri", "TypeScript"],
    delay: "rd3",
  },
  {
    href: "#",
    cat: "Trung Son Alpha · Field · Feb 2025",
    name: "Product Scanner",
    desc: "Mobile-first barcode scanning application for field staff to track product inventory and verify shipments in real-time. Integrates with the OMS to sync stock levels and flag discrepancies during warehouse and delivery operations.",
    tags: ["Golang", "Wails", "PostgreSQL", "Docker"],
    delay: "rd3",
  },
];

export default function SectionWork() {
  return (
    <section id="work" className="relative overflow-hidden px-5 pt-10 pb-16 md:px-18 md:pt-16 md:pb-20">
      <div className="relative z-10">
        <SectionHeading line1="SELECTED" line2="WORK" />
        <div className="flex flex-col gap-2">
          {projects.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target={p.href !== "#" ? "_blank" : undefined}
              rel={p.href !== "#" ? "noopener noreferrer" : undefined}
              className={`reveal ${p.delay} group block rounded-(--r) no-underline transition-all duration-200 hover:-translate-y-px hover:bg-(--primary)/5`}
            >
              <div className="p-7">
                <div className="mb-2.5 flex items-start justify-between gap-3">
                  <div>
                    <p className="mb-0.75 text-[10px] font-bold uppercase tracking-[0.16em] text-(--primary)">
                      {p.cat}
                    </p>
                    <h3 className="text-[clamp(15px,1.8vw,19px)] font-bold tracking-[-0.01em] text-(--text) transition-colors duration-200 group-hover:text-(--primary)">
                      {p.name}
                    </h3>
                  </div>
                  {p.href !== "#" && (
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-(--raised) text-(--muted) transition-all duration-200 group-hover:translate-x-px group-hover:-translate-y-px group-hover:bg-(--primary) group-hover:text-white">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                </div>
                <p className="mb-4 max-w-[58ch] text-[13.5px] leading-[1.7] text-(--muted)">
                  {p.desc}
                </p>
                <div className="flex flex-wrap gap-1.25">
                  {p.tags.map((t) => (
                    <span key={t} className="font-mono-code rounded-(--r) bg-(--primary)/8 px-2 py-0.75 text-[10.5px] font-medium text-(--primary)">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
