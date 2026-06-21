
import { AppShell } from "@/components/AppShell";
import { PageTitle } from "@/components/PageTitle";
import { demoStats, demoStudents } from "@/lib/demo";
import { BarChart3, BookOpen, Gamepad2, GraduationCap, Trophy, Users } from "lucide-react";

export default function DashboardPage() {
  const cards = [
    { label: "Alunos cadastrados", value: demoStats.students, icon: Users, detail: "alunos vinculados às instituições" },
    { label: "Turmas ativas", value: demoStats.classes, icon: GraduationCap, detail: "grupos acompanhados pelo portal" },
    { label: "Missões", value: demoStats.missions, icon: Gamepad2, detail: "etapas pedagógicas no jogo" },
    { label: "Perguntas", value: demoStats.questions, icon: BookOpen, detail: "questões históricas cadastradas" },
  ];

  return (
    <AppShell>
      <PageTitle
        eyebrow="Visão geral"
        title="Dashboard institucional"
        description="Resumo executivo para apresentação do Tropicália a escolas, coordenação pedagógica e parceiros."
      />

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="card p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                  <Icon />
                </div>
                <span className="text-xs font-bold text-emerald-700">+ demo</span>
              </div>
              <p className="mt-5 text-sm font-semibold text-slate-500">{card.label}</p>
              <p className="mt-2 text-4xl font-black text-slate-950">{card.value}</p>
              <p className="mt-2 text-sm text-slate-500">{card.detail}</p>
            </div>
          );
        })}
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[1fr_.8fr]">
        <div className="card p-6">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-black text-slate-950">Desempenho por capítulo</h3>
            <BarChart3 className="text-slate-400" />
          </div>
          {[
            ["Brasil Colônia", 84],
            ["Brasil Império", 62],
            ["Brasil República", 41],
          ].map(([label, value]) => (
            <div key={label as string} className="mb-5">
              <div className="mb-2 flex justify-between text-sm font-bold">
                <span>{label}</span>
                <span>{value}%</span>
              </div>
              <div className="h-3 rounded-full bg-slate-100">
                <div className="h-3 rounded-full bg-emerald-600" style={{ width: `${value}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="card p-6">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-black text-slate-950">Top alunos</h3>
            <Trophy className="text-amber-500" />
          </div>
          <div className="space-y-3">
            {demoStudents.slice(0, 4).map((student, index) => (
              <div key={student.id} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                <div>
                  <p className="font-bold text-slate-950">{index + 1}. {student.name}</p>
                  <p className="text-sm text-slate-500">{student.class} • {student.accuracy}% acerto</p>
                </div>
                <p className="text-lg font-black text-emerald-700">{student.score}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
