// Interfaz para los observadores
export interface Observador {
  notificar(equipo: Equipo, nuevoEstado: string): void;
}

// Forward declaration para evitar error de referencia circular
export class Equipo {
  nombre!: string;
}
