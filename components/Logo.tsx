
import { Sparkles } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-700 text-white shadow-sm">
        <Sparkles size={22} />
      </div>
      <div>
        <p className="text-lg font-black leading-none tracking-tight text-slate-950">Tropicália</p>
        <p className="text-xs font-medium text-slate-500">Portal Educacional</p>
      </div>
    </div>
  );
}
