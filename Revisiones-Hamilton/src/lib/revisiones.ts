import {
  collection,
  addDoc,
  updateDoc,
  doc,
  getDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { db, storage } from "./firebase";
import { Revision } from "./types";

const COLECCION = "revisiones";

/** Trae todas las revisiones, la más nueva primero. */
export async function listarRevisiones(): Promise<Revision[]> {
  const q = query(collection(db, COLECCION), orderBy("creadoEn", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Revision, "id">) }));
}

export async function obtenerRevision(id: string): Promise<Revision | null> {
  const referencia = doc(db, COLECCION, id);
  const snap = await getDoc(referencia);
  if (!snap.exists()) return null;
  return { id: snap.id, ...(snap.data() as Omit<Revision, "id">) };
}

export async function crearRevision(
  datos: Omit<Revision, "id" | "creadoEn" | "actualizadoEn">
): Promise<string> {
  const docRef = await addDoc(collection(db, COLECCION), {
    ...datos,
    creadoEn: serverTimestamp(),
    actualizadoEn: serverTimestamp(),
  });
  return docRef.id;
}

export async function actualizarRevision(
  id: string,
  datos: Partial<Revision>
): Promise<void> {
  await updateDoc(doc(db, COLECCION, id), {
    ...datos,
    actualizadoEn: serverTimestamp(),
  });
}

/**
 * Sube una foto a Firebase Storage con progreso, y devuelve la URL
 * pública para guardarla en el documento de Firestore.
 */
export function subirFoto(
  archivo: File,
  carpeta: "antes" | "despues",
  onProgreso?: (porcentaje: number) => void
): Promise<string> {
  return new Promise((resolve, reject) => {
    const nombre = `${carpeta}/${Date.now()}_${archivo.name}`;
    const storageRef = ref(storage, `revisiones/${nombre}`);
    const tarea = uploadBytesResumable(storageRef, archivo);

    tarea.on(
      "state_changed",
      (snapshot) => {
        const porcentaje = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        onProgreso?.(porcentaje);
      },
      (error) => reject(error),
      async () => {
        const url = await getDownloadURL(tarea.snapshot.ref);
        resolve(url);
      }
    );
  });
}
