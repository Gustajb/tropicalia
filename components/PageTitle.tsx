
type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
};

export function PageTitle({ eyebrow, title, description, action }: Props) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div>
        {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-emerald-700">{eyebrow}</p>}
        <h2 className="text-3xl font-black tracking-tight text-slate-950">{title}</h2>
        {description && <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-500">{description}</p>}
      </div>
      {action}
    </div>
  );
}
