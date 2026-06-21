
import Link from "next/link";
import { Logo } from "./Logo";

export function PublicHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
          <a href="/#solucao">Solução</a>
          <a href="/#recursos">Recursos</a>
          <a href="/#dados">Dados</a>
          <a href="/#apresentacao">Apresentação</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="btn-secondary hidden sm:inline-flex">Entrar</Link>
          <Link href="/register" className="btn-primary">Solicitar acesso</Link>
        </div>
      </div>
    </header>
  );
}
