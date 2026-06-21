
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  Building2,
  Crown,
  FileText,
  GraduationCap,
  Home,
  LogOut,
  Medal,
  ScrollText,
  Settings,
  Trophy,
  Users,
} from "lucide-react";
import { Logo } from "./Logo";
import { supabase } from "@/lib/supabase";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/institutions", label: "Instituições", icon: Building2 },
  { href: "/students", label: "Alunos", icon: Users },
  { href: "/classes", label: "Turmas", icon: GraduationCap },
  { href: "/missions", label: "Missões", icon: ScrollText },
  { href: "/questions", label: "Perguntas", icon: BookOpen },
  { href: "/rankings", label: "Rankings", icon: Trophy },
  { href: "/hall-of-fame", label: "Hall da Fama", icon: Crown },
  { href: "/reports", label: "Relatórios", icon: FileText },
  { href: "/settings", label: "Configurações", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-white/85 p-5 backdrop-blur-xl lg:block">
        <Logo />
        <nav className="mt-10 space-y-1">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  active ? "bg-emerald-700 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-5 left-5 right-5 rounded-3xl bg-amber-50 p-4 text-sm text-amber-950">
          <div className="mb-2 flex items-center gap-2 font-bold">
            <Medal size={18} /> Modo apresentação
          </div>
          <p className="leading-6 text-amber-900/80">
            Dados conectados ao Supabase quando as chaves estiverem configuradas.
          </p>
        </div>
      </aside>

      <main className="lg:pl-72">
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
          <div className="flex items-center justify-between px-5 py-4 lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">Portal Tropicália</p>
              <h1 className="text-xl font-black tracking-tight text-slate-950">Gestão educacional e desempenho</h1>
            </div>
            <button onClick={logout} className="btn-secondary gap-2">
              <LogOut size={16} />
              Sair
            </button>
          </div>
        </header>

        <div className="px-5 py-8 lg:px-8">{children}</div>
      </main>
    </div>
  );
}
