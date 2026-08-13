"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import RevisionForm from "@/components/RevisionForm";

function NuevaRevision() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-100 px-4 py-4 flex items-center gap-3 sticky top-0 z-10">
        <Link href="/" className="text-slate-400 hover:text-slate-600">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="font-bold text-slate-800">Nueva revisión</h1>
      </header>
      <RevisionForm />
    </div>
  );
}

export default function NuevaRevisionPage() {
  return (
    <ProtectedRoute>
      <NuevaRevision />
    </ProtectedRoute>
  );
}
