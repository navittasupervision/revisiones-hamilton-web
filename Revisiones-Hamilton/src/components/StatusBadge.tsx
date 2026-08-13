import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import { StatusRevision } from "@/lib/types";

const ESTILOS: Record<StatusRevision, { bg: string; texto: string; icono: React.ReactNode }> = {
  Aceptada: {
    bg: "bg-emerald-50",
    texto: "text-emerald-700",
    icono: <CheckCircle2 size={14} />,
  },
  "No Aceptada": {
    bg: "bg-red-50",
    texto: "text-red-700",
    icono: <XCircle size={14} />,
  },
  Corregida: {
    bg: "bg-blue-50",
    texto: "text-blue-700",
    icono: <RotateCcw size={14} />,
  },
};

export default function StatusBadge({ status }: { status: StatusRevision }) {
  const estilo = ESTILOS[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${estilo.bg} ${estilo.texto}`}
    >
      {estilo.icono}
      {status}
    </span>
  );
}
