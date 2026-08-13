"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, LogOut, ClipboardList, Loader2 } from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import StatusBadge from "@/components/StatusBadge";
import { useAuth } from "@/context/AuthContext";
import { listarRevisiones } from "@/lib/revisiones";
import { Revision } from "@/lib/types";

function ListaRevisiones() {
  const { logout, user } = useAuth();
  const [revisiones, setRevisiones] = useState<Revision[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    listarRevisiones()
      .then(setRevisiones)
      .finally(() => setCargando(false));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <header className="bg-[#16325C] text-white px-5 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <ClipboardList size={22} />
          <div>
            <h1 className="font-bold leading-tight">Revisiones Hamilton</h1>
            <p className="text-xs text-white/60 leading-tight">
              {revisiones.length} registrada{revisiones.length === 1 ? "" : "s"}
            </p>
          </div>
        </div>
        <button
          onClick={logout}
          title={user?.email ?? ""}
          className="text-white/70 hover:text-white transition-colors"
        >
          <LogOut size={20} />
        </button>
      </header>

      <main className="p-4 space-y-3">
        {cargando && (
          <div className="flex justify-center py-16">
            <Loader2 className="animate-spin text-slate-300" size={28} />
          </div>
        )}

        {!cargando && revisiones.length === 0 && (
          <p className="text-center text-slate-400 py-16">
            Todavía no hay revisiones registradas.
            <br />
            Toca el botón + para crear la primera.
          </p>
        )}

        {revisiones.map((r) => (
          <Link
            key={r.id}
            href={`/revision/${r.id}`}
            className="block bg-white rounded-2xl shadow-sm p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold text-slate-800 truncate">{r.tarea}</p>
                <p className="text-sm text-slate-400 truncate">
                  {r.empresa} · {r.responsable}
                </p>
              </div>
              <StatusBadge status={r.status} />
            </div>
            <p className="text-xs text-slate-400 mt-2">{r.fechaRevision}</p>
          </Link>
        ))}
      </main>

      <Link
        href="/nueva"
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[#16325C] text-white flex items-center justify-center shadow-lg hover:bg-[#0f2445] transition-colors"
        aria-label="Nueva revisión"
      >
        <Plus size={26} />
      </Link>
    </div>
  );
}

export default function Home() {
  return (
    <ProtectedRoute>
      <ListaRevisiones />
    </ProtectedRoute>
  );
}
