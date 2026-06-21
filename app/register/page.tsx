
"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "../../components/Logo";

export default function RegisterPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="grid min-h-screen place-items-center px-5 py-10">
      <div className="w-full max-w-2xl">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <section className="card p-8">
          <h1 className="text-3xl font-black tracking-tight text-slate-950">Solicitar acesso institucional</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Esta página é uma apresentação funcional. O envio pode ser conectado ao Supabase ou a um formulário institucional.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none" placeholder="Nome da instituição" />
            <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none" placeholder="CNPJ" />
            <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none" placeholder="Email institucional" />
            <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none" placeholder="Telefone" />
            <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none" placeholder="Cidade" />
            <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none" placeholder="Estado" />
          </div>

          {sent && <p className="mt-4 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">Solicitação registrada para demonstração.</p>}

          <div className="mt-6 flex gap-3">
            <button onClick={() => setSent(true)} className="btn-primary">Enviar solicitação</button>
            <Link href="/" className="btn-secondary">Voltar</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
