import { useSyncExternalStore } from "react";

let query = "";
const listeners = new Set<() => void>();

/** Texto del buscador del encabezado; lo lee el catálogo de la portada. */
export const searchQuery = {
  set(value: string) {
    query = value;
    listeners.forEach((l) => l());
  },
  useValue() {
    return useSyncExternalStore(
      (l) => {
        listeners.add(l);
        return () => listeners.delete(l);
      },
      () => query,
      () => "",
    );
  },
};

let category = "Todos";
const catListeners = new Set<() => void>();

/** Categoría elegida (en el encabezado o en la portada); "Todos" no filtra. */
export const categoryFilter = {
  set(value: string) {
    category = value;
    catListeners.forEach((l) => l());
  },
  useValue() {
    return useSyncExternalStore(
      (l) => {
        catListeners.add(l);
        return () => catListeners.delete(l);
      },
      () => category,
      () => "Todos",
    );
  },
};

let modalOpen = false;
const modalListeners = new Set<() => void>();

/** Ventana de búsqueda del móvil (se abre desde el ícono del encabezado o desde "Buscar" abajo). */
export const searchModal = {
  set(value: boolean) {
    modalOpen = value;
    modalListeners.forEach((l) => l());
  },
  useValue() {
    return useSyncExternalStore(
      (l) => {
        modalListeners.add(l);
        return () => modalListeners.delete(l);
      },
      () => modalOpen,
      () => false,
    );
  },
};
