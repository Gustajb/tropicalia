
"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { supabase } from "@/lib/supabase";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function recover() {
    setMessage("Se este email estiver cadastrado, enviaremos instruções de recuperação.");
    if (email && !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.includes("COLE")) {
      await supabase.auth.resetPasswordForEmail(email);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center px-5">
      <section className="card w-full max-w-md p-8">
        <div className="mb-8 flex justify-center"><Logo /></div>
        <h1 className="text-3xl font-black">Recuperar senha</h1>
        <p className="mt-2 text-sm text-slate-500">Informe seu email para receber instruções.</p>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@instituicao.com" className="mt-6 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none" />
        {message && <p className="mt-4 text-sm font-semibold text-emerald-700">{message}</p>}
        <button onClick={recover} className="btn-primary mt-6 w-full">Enviar</button>
        <Link href="/login" className="mt-5 block text-center text-sm font-semibold text-slate-500">Voltar ao login</Link>
      </section>
    </main>
  );
}
