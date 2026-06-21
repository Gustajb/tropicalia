
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Mail, LockKeyhole, Globe } from "lucide-react";
import { Logo } from "../../components/Logo";
import { supabase } from "../../lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("demo@tropicalia.com");
  const [password, setPassword] = useState("Tropicalia@2026");
  const [message, setMessage] = useState("");

  async function signIn() {
    setMessage("");

    if (!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.includes("COLE")) {
      router.push("/dashboard");
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setMessage("Não foi possível entrar. Verifique usuário, senha e permissões.");
      return;
    }

    router.push("/dashboard");
  }

  async function signInGoogle() {
    setMessage("");

    if (!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.includes("COLE")) {
      router.push("/dashboard");
      return;
    }

    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${location.origin}/dashboard` },
    });
  }

  return (
    <main className="grid min-h-screen place-items-center px-5 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <section className="card p-8">
          <h1 className="text-3xl font-black tracking-tight text-slate-950">Entrar no portal</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Acesso para administradores globais, instituições e professores.
          </p>

          <button onClick={signInGoogle} className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50">
            <Globe size={18} />
            Entrar com Google
          </button>

          <div className="my-6 h-px bg-slate-200" />

          <label className="text-sm font-bold text-slate-700">Email</label>
          <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <Mail size={18} className="text-slate-400" />
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-transparent text-sm outline-none" />
          </div>

          <label className="mt-4 block text-sm font-bold text-slate-700">Senha</label>
          <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <LockKeyhole size={18} className="text-slate-400" />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-transparent text-sm outline-none" />
          </div>

          {message && <p className="mt-4 text-sm font-semibold text-red-600">{message}</p>}

          <button onClick={signIn} className="btn-primary mt-6 w-full">
            Entrar
          </button>

          <div className="mt-5 flex justify-between text-sm font-semibold text-slate-500">
            <Link href="/forgot-password">Esqueci minha senha</Link>
            <Link href="/register">Solicitar acesso</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
