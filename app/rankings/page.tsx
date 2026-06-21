
import { AppShell } from "@/components/AppShell";
import { PageTitle } from "@/components/PageTitle";
import { demoRankings } from "@/lib/demo";

export default function Page() {
  return (
    <AppShell>
      <PageTitle
        eyebrow="Portal Tropicália"
        title="Rankings"
        description="Compare desempenho global, institucional e por turma."
        action={<button className="btn-primary">Novo registro</button>}
      />
      
        <section className="card p-6">
          <div className="space-y-3">
            {demoRankings.map((item) => (
              <div key={item.position} className="flex items-center justify-between rounded-2xl bg-slate-50 p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 font-black text-amber-700">{item.position}</div>
                  <div>
                    <p className="font-black text-slate-950">{item.name}</p>
                    <p className="text-sm text-slate-500">{item.institution}</p>
                  </div>
                </div>
                <p className="text-xl font-black text-emerald-700">{item.score}</p>
              </div>
            ))}
          </div>
        </section>
        
    </AppShell>
  );
}
