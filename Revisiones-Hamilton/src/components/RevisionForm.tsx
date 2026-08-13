"use client";

import { useState, FormEvent, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Camera, Upload, Loader2 } from "lucide-react";
import { Revision, StatusRevision } from "@/lib/types";
import { crearRevision, actualizarRevision, subirFoto } from "@/lib/revisiones";
import { useAuth } from "@/context/AuthContext";

// TODO: reemplaza estas listas con tus empresas y responsables reales
// (o cámbialas más adelante para que se lean desde Firestore).
const EMPRESAS = ["NABLA", "ECA", "Bioingeniería"];
const RESPONSABLES = ["Ing. Erick Alvarez", "Ing. Hugo Mazariegos", "Ing. Julio Pérez"];

const estiloInput =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-800 outline-none focus:ring-2 focus:ring-[#16325C]/30 focus:border-[#16325C] transition-shadow";

interface Props {
  revisionExistente?: Revision;
}

export default function RevisionForm({ revisionExistente }: Props) {
  const router = useRouter();
  const { user } = useAuth();
  const esEdicion = Boolean(revisionExistente?.id);

  const [tarea, setTarea] = useState(revisionExistente?.tarea ?? "");
  const [empresa, setEmpresa] = useState(revisionExistente?.empresa ?? "");
  const [responsable, setResponsable] = useState(revisionExistente?.responsable ?? "");
  const [fechaRevision, setFechaRevision] = useState(revisionExistente?.fechaRevision ?? "");
  const [status, setStatus] = useState<StatusRevision>(revisionExistente?.status ?? "Aceptada");
  const [comentario, setComentario] = useState(revisionExistente?.comentario ?? "");
  const [fechaCorreccion, setFechaCorreccion] = useState(revisionExistente?.fechaCorreccion ?? "");

  const [fotoAntes, setFotoAntes] = useState<File | null>(null);
  const [fotoDespues, setFotoDespues] = useState<File | null>(null);
  const [progresoAntes, setProgresoAntes] = useState(0);
  const [progresoDespues, setProgresoDespues] = useState(0);

  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  const manejarSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!tarea || !empresa || !fechaRevision) {
      setError("Área revisada, empresa y fecha de revisión son obligatorios.");
      return;
    }

    setGuardando(true);
    try {
      let fotoAntesUrl = revisionExistente?.fotoAntesUrl;
      let fotoDespuesUrl = revisionExistente?.fotoDespuesUrl;

      if (fotoAntes) fotoAntesUrl = await subirFoto(fotoAntes, "antes", setProgresoAntes);
      if (fotoDespues) fotoDespuesUrl = await subirFoto(fotoDespues, "despues", setProgresoDespues);

      const datos = {
        tarea,
        empresa,
        responsable,
        fechaRevision,
        status,
        comentario,
        fechaCorreccion,
        fotoAntesUrl,
        fotoDespuesUrl,
        creadoPor: revisionExistente?.creadoPor ?? user?.email ?? "",
      };

      if (esEdicion && revisionExistente?.id) {
        await actualizarRevision(revisionExistente.id, datos);
      } else {
        await crearRevision(datos);
      }

      router.push("/");
    } catch (err) {
      console.error(err);
      setError("Ocurrió un error al guardar. Intenta de nuevo.");
    } finally {
      setGuardando(false);
    }
  };

  return (
    <form onSubmit={manejarSubmit} className="max-w-lg mx-auto p-4 space-y-5 pb-28">
      <CampoFoto
        etiqueta="Fotografía antes"
        archivo={fotoAntes}
        urlExistente={revisionExistente?.fotoAntesUrl}
        progreso={progresoAntes}
        onSeleccionar={setFotoAntes}
      />

      <Campo etiqueta="Área revisada">
        <input
          value={tarea}
          onChange={(e) => setTarea(e.target.value)}
          placeholder="Ej: Cimentación Nivel 1"
          className={estiloInput}
        />
      </Campo>

      <Campo etiqueta="Observaciones">
        <textarea
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
          placeholder="Detalles de la revisión..."
          rows={3}
          className={estiloInput}
        />
      </Campo>

      <div className="grid grid-cols-2 gap-4">
        <Campo etiqueta="Empresa responsable">
          <select value={empresa} onChange={(e) => setEmpresa(e.target.value)} className={estiloInput}>
            <option value="">Seleccionar...</option>
            {EMPRESAS.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </Campo>
        <Campo etiqueta="Persona responsable">
          <select
            value={responsable}
            onChange={(e) => setResponsable(e.target.value)}
            className={estiloInput}
          >
            <option value="">Seleccionar persona...</option>
            {RESPONSABLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </Campo>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Campo etiqueta="Fecha revisión">
          <input
            type="date"
            value={fechaRevision}
            onChange={(e) => setFechaRevision(e.target.value)}
            className={estiloInput}
          />
        </Campo>
        <Campo etiqueta="Status">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as StatusRevision)}
            className={estiloInput}
          >
            <option value="Aceptada">Aceptada</option>
            <option value="No Aceptada">No Aceptada</option>
            <option value="Corregida">Corregida</option>
          </select>
        </Campo>
      </div>

      <Campo etiqueta="Fecha corrección">
        <input
          type="date"
          value={fechaCorreccion}
          onChange={(e) => setFechaCorreccion(e.target.value)}
          className={estiloInput}
        />
      </Campo>

      <CampoFoto
        etiqueta="Fotografía después"
        archivo={fotoDespues}
        urlExistente={revisionExistente?.fotoDespuesUrl}
        progreso={progresoDespues}
        onSeleccionar={setFotoDespues}
      />

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 p-4">
        <div className="max-w-lg mx-auto flex gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex-1 rounded-xl border border-slate-200 text-slate-600 font-semibold py-3 hover:bg-slate-50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={guardando}
            className="flex-[2] rounded-xl bg-[#16325C] text-white font-semibold py-3 hover:bg-[#0f2445] disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {guardando && <Loader2 className="animate-spin" size={18} />}
            {guardando ? "Guardando..." : "Guardar revisión"}
          </button>
        </div>
      </div>
    </form>
  );
}

function Campo({ etiqueta, children }: { etiqueta: string; children: ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
        {etiqueta}
      </label>
      {children}
    </div>
  );
}

function CampoFoto({
  etiqueta,
  archivo,
  urlExistente,
  progreso,
  onSeleccionar,
}: {
  etiqueta: string;
  archivo: File | null;
  urlExistente?: string;
  progreso: number;
  onSeleccionar: (f: File) => void;
}) {
  const preview = archivo ? URL.createObjectURL(archivo) : urlExistente;

  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
        {etiqueta}
      </label>

      {preview && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={preview} alt={etiqueta} className="w-full h-40 object-cover rounded-xl mb-2" />
      )}

      <div className="grid grid-cols-2 gap-3">
        <label className="rounded-xl border border-slate-200 bg-slate-50 text-slate-600 font-medium py-2.5 flex items-center justify-center gap-2 cursor-pointer hover:bg-slate-100">
          <Upload size={16} />
          Subir
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && onSeleccionar(e.target.files[0])}
          />
        </label>
        <label className="rounded-xl bg-[#16325C] text-white font-medium py-2.5 flex items-center justify-center gap-2 cursor-pointer hover:bg-[#0f2445]">
          <Camera size={16} />
          Cámara
          <input
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && onSeleccionar(e.target.files[0])}
          />
        </label>
      </div>

      {progreso > 0 && progreso < 100 && (
        <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#16325C] transition-all"
            style={{ width: `${progreso}%` }}
          />
        </div>
      )}
    </div>
  );
}
