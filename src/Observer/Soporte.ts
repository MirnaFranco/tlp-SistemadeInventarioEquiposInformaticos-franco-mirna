import type { Observador } from "./Observador";
import { EquipoObserver } from "./EquipoObserver";

// Clase que actúa como observador
export class Soporte implements Observador {
  notificar(equipo: EquipoObserver, nuevoEstado: string): void {
    console.log(
      `Soporte notificado: ${equipo.nombre} ha cambiado su estado a ${nuevoEstado}.`
    );
  }
}
