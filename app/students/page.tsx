
import { AppShell } from "@/components/AppShell";
import { PageTitle } from "@/components/PageTitle";
import { demoStudents } from "@/lib/demo";

export default function Page() {
  return (
    <AppShell>
      <PageTitle
        eyebrow="Portal Tropicália"
        title="Alunos"
        description="Gestão de alunos, matrícula, instituição, turma, pontuação e desempenho individual."
        action={<button className="btn-primary">Novo registro</button>}
      />
      
        <section className="card overflow-hidden p-0">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-6 py-4">Aluno</th>
                <th className="px-6 py-4">Turma</th>
                <th className="px-6 py-4">Matrícula</th>
                <th className="px-6 py-4">Pontuação</th>
                <th className="px-6 py-4">Acertos</th>
              </tr>
            </thead>
            <tbody>
              {demoStudents.map((student) => (
                <tr key={student.id} className="border-t border-slate-100">
                  <td className="px-6 py-4">
                    <p className="font-bold text-slate-950">{student.name}</p>
                    <p className="text-slate-500">{student.email}</p>
                  </td>
                  <td className="px-6 py-4">{student.class}</td>
                  <td className="px-6 py-4">{student.enrollment_number}</td>
                  <td className="px-6 py-4 font-black text-emerald-700">{student.score}</td>
                  <td className="px-6 py-4">{student.accuracy}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        
    </AppShell>
  );
}
