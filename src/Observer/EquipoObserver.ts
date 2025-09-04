import type { Observador } from "./Observador";

export class EquipoObserver {
  private observadores: Observador[] = [];

  constructor(
    public nombre: string,
    public tipo: string,
    private estado: string
  ) {}

  public agregarObservador(observador: Observador): void {
    this.observadores.push(observador);
  }

  public cambiarEstado(nuevoEstado: string): void {
    this.estado = nuevoEstado;
    this.notificarObservadores();
  }

  private notificarObservadores(): void {
    for (const obs of this.observadores) {
      obs.notificar(this, this.estado);
    }
  }
}
