
import { AppShell } from "@/components/AppShell";
import { PageTitle } from "@/components/PageTitle";


export default function Page() {
  return (
    <AppShell>
      <PageTitle
        eyebrow="Portal Tropicália"
        title="Configurações"
        description="Controle dados da conta, permissões, aparência e integrações."
        action={<button className="btn-primary">Novo registro</button>}
      />
      
        <section className="grid gap-5 md:grid-cols-3">
          {["Cadastro", "Acompanhamento", "Relatórios"].map((item) => (
            <div key={item} className="card p-6">
              <h3 className="text-lg font-black text-slate-950">{item}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Área preparada para integração com Supabase, mantendo visual limpo e profissional para apresentação.
              </p>
            </div>
          ))}
        </section>
        
    </AppShell>
  );
}
