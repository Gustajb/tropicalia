
import Link from "next/link";
import {
  BarChart3,
  BookOpenCheck,
  Building2,
  CheckCircle2,
  Crown,
  Database,
  Gamepad2,
  GraduationCap,
  ImagePlus,
  Landmark,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { PublicHeader } from "../components/PublicHeader";
import { MetricCard } from "../components/MetricCard";

const features = [
  {
    icon: Users,
    title: "Gestão de alunos",
    text: "Acompanhe cadastro, matrícula, instituição, turma, progresso e desempenho individual.",
  },
  {
    icon: GraduationCap,
    title: "Turmas e instituições",
    text: "Organize alunos por instituição e turma, com acesso separado para cada responsável.",
  },
  {
    icon: BookOpenCheck,
    title: "Missões e perguntas",
    text: "Personalize missões, objetivos, perguntas, alternativas, imagens e vídeos.",
  },
  {
    icon: BarChart3,
    title: "Relatórios",
    text: "Visualize pontuação, respostas, taxa de acerto, rankings e evolução do aluno.",
  },
  {
    icon: ImagePlus,
    title: "Upload de imagens",
    text: "Use Supabase Storage para imagens de perguntas, sprites e materiais didáticos.",
  },
  {
    icon: ShieldCheck,
    title: "Controle de acesso",
    text: "Administrador global, instituição e professores com permissões separadas.",
  },
];

export default function Home() {
  return (
    <>
      <PublicHeader />

      <main>
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 lg:grid-cols-[1.05fr_.95fr] lg:py-28">
            <div>
              <div className="badge mb-6 inline-flex items-center gap-2">
                <Sparkles size={14} />
                Jogo educativo 2D sobre História do Brasil
              </div>
              <h1 className="max-w-4xl text-5xl font-black tracking-tight text-slate-950 md:text-7xl">
                Portal institucional para acompanhar o aprendizado no Tropicália.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
                Uma plataforma limpa e profissional para instituições gerenciarem alunos,
                turmas, conteúdos, missões, perguntas, rankings e relatórios conectados
                diretamente ao jogo feito em Godot.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/login" className="btn-primary">
                  Acessar demonstração
                </Link>
                <a href="#apresentacao" className="btn-secondary">
                  Ver proposta
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="card overflow-hidden p-4">
                <div className="rounded-2xl bg-slate-950 p-5 text-white">
                  <div className="flex items-center justify-between border-b border-white/10 pb-5">
                    <div>
                      <p className="text-sm text-emerald-300">Dashboard</p>
                      <h2 className="text-2xl font-black">Instituição IFBA</h2>
                    </div>
                    <Gamepad2 className="text-amber-300" />
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-3">
                    {["Alunos", "Missões", "Acertos"].map((label, idx) => (
                      <div key={label} className="rounded-2xl bg-white/10 p-4">
                        <p className="text-xs text-white/60">{label}</p>
                        <p className="mt-2 text-2xl font-black">{["128", "32", "84%"][idx]}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-2xl bg-white p-5 text-slate-950">
                    <p className="text-sm font-bold text-slate-500">Progresso dos alunos</p>
                    <div className="mt-4 space-y-4">
                      {["Brasil Colônia", "Brasil Império", "Brasil República"].map((item, idx) => (
                        <div key={item}>
                          <div className="mb-2 flex justify-between text-sm font-semibold">
                            <span>{item}</span>
                            <span>{[76, 52, 31][idx]}%</span>
                          </div>
                          <div className="h-3 rounded-full bg-slate-100">
                            <div
                              className="h-3 rounded-full bg-emerald-600"
                              style={{ width: `${[76, 52, 31][idx]}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="solucao" className="mx-auto max-w-7xl px-5 py-12">
          <div className="grid gap-5 md:grid-cols-3">
            <MetricCard label="Integração" value="Godot + Supabase" detail="O jogo salva progresso e o portal apresenta os dados." />
            <MetricCard label="Acesso" value="Institucional" detail="Cada escola acompanha seus próprios alunos e turmas." />
            <MetricCard label="Conteúdo" value="Editável" detail="Perguntas, missões e imagens podem ser personalizados." />
          </div>
        </section>

        <section id="recursos" className="mx-auto max-w-7xl px-5 py-16">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-700">Recursos</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950">
              Tudo que a instituição precisa para aplicar o jogo em sala.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card p-7">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                    <Icon />
                  </div>
                  <h3 className="text-lg font-black text-slate-950">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-500">{item.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section id="dados" className="mx-auto max-w-7xl px-5 py-16">
          <div className="card grid gap-8 p-8 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-700">
                <Database />
              </div>
              <h2 className="text-3xl font-black tracking-tight text-slate-950">
                Uma base única para jogo e portal.
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                O Godot registra respostas, missões, sessões, combate e pontuação. O portal
                lê esses dados em tempo real e transforma em relatórios para instituições.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                "institutions",
                "players",
                "classes",
                "missions",
                "questions",
                "player_answers",
                "player_progress",
                "rankings",
              ].map((table) => (
                <div key={table} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-700">
                  {table}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="apresentacao" className="mx-auto max-w-7xl px-5 py-20">
          <div className="soft-card p-8 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-700 text-white">
              <Landmark />
            </div>
            <h2 className="text-4xl font-black tracking-tight text-slate-950">
              Pronto para apresentação institucional.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600">
              Este portal foi estruturado para demonstrar a proposta a escolas, professores,
              coordenação pedagógica e possíveis parceiros do projeto Tropicália.
            </p>
            <div className="mt-8">
              <Link href="/dashboard" className="btn-primary">
                Abrir painel de demonstração
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
