export type StatusRevision = "Aceptada" | "No Aceptada" | "Corregida";

export interface Revision {
  id?: string;
  tarea: string;
  empresa: string;
  responsable: string;
  fechaRevision: string; // formato yyyy-mm-dd
  status: StatusRevision;
  comentario: string;
  fechaCorreccion?: string;
  fotoAntesUrl?: string;
  fotoDespuesUrl?: string;
  creadoPor?: string;
  // Estos dos los pone Firestore automáticamente (serverTimestamp).
  creadoEn?: unknown;
  actualizadoEn?: unknown;
}
