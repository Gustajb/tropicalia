
import { AppShell } from "@/components/AppShell";
import { PageTitle } from "@/components/PageTitle";
import { demoQuestions } from "@/lib/demo";

export default function Page() {
  return (
    <AppShell>
      <PageTitle
        eyebrow="Portal Tropicália"
        title="Perguntas"
        description="Gerencie questões, alternativas, dificuldade e imagens integradas ao jogo."
        action={<button className="btn-primary">Novo registro</button>}
      />
      
        <section className="grid gap-4">
          {demoQuestions.map((q) => (
            <div key={q.id} className="card p-6">
              <div className="flex flex-col justify-between gap-4 md:flex-row">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">{q.difficulty} • {q.question_type}</p>
                  <h3 className="mt-2 text-lg font-black text-slate-950">{q.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{q.question_text}</p>
                </div>
                <span className="badge h-fit">{q.active ? "Ativa" : "Inativa"}</span>
              </div>
            </div>
          ))}
        </section>
        
    </AppShell>
  );
}
