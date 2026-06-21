
import { AppShell } from "@/components/AppShell";
import { PageTitle } from "@/components/PageTitle";
import { demoMissions } from "@/lib/demo";

export default function Page() {
  return (
    <AppShell>
      <PageTitle
        eyebrow="Portal Tropicália"
        title="Missões"
        description="Crie e edite missões, ordem cronológica, recompensas e objetivos."
        action={<button className="btn-primary">Novo registro</button>}
      />
      
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {demoMissions.map((mission) => (
            <div key={mission.id} className="card p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">Ordem {mission.mission_order}</p>
              <h3 className="mt-2 text-xl font-black text-slate-950">{mission.title}</h3>
              <p className="mt-2 text-sm text-slate-500">{mission.chapter}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="badge">{mission.reward_score} pontos</span>
                <span className="text-sm font-bold text-slate-500">{mission.active ? "Ativa" : "Inativa"}</span>
              </div>
            </div>
          ))}
        </section>
        
    </AppShell>
  );
}
