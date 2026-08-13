"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import RevisionForm from "@/components/RevisionForm";
import { obtenerRevision } from "@/lib/revisiones";
import { Revision } from "@/lib/types";

function DetalleRevision() {
  const params = useParams<{ id: string }>();
  // undefined = todavía cargando · null = no existe · objeto = ya cargó
  const [revision, setRevision] = useState<Revision | null | undefined>(undefined);

  useEffect(() => {
    if (typeof params.id === "string") {
      obtenerRevision(params.id).then(setRevision);
    }
  }, [params.id]);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-100 px-4 py-4 flex items-center gap-3 sticky top-0 z-10">
        <Link href="/" className="text-slate-400 hover:text-slate-600">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="font-bold text-slate-800">Editar revisión</h1>
      </header>

      {revision === undefined && (
        <div className="flex justify-center py-16">
          <Loader2 className="animate-spin text-slate-300" size={28} />
        </div>
      )}

      {revision === null && (
        <p className="text-center text-slate-400 py-16">No se encontró esta revisión.</p>
      )}

      {revision && <RevisionForm revisionExistente={revision} />}
    </div>
  );
}

export default function Page() {
  return (
    <ProtectedRoute>
      <DetalleRevision />
    </ProtectedRoute>
  );
}
