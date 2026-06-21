
type Props = {
  label: string;
  value: string;
  detail: string;
};

export function MetricCard({ label, value, detail }: Props) {
  return (
    <div className="card p-6">
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p className="mt-3 text-4xl font-black tracking-tight text-slate-950">{value}</p>
      <p className="mt-2 text-sm leading-6 text-slate-500">{detail}</p>
    </div>
  );
}
