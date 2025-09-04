// Clase abstracta base para todos los equipos
export abstract class EquipoBase {
  constructor(
    public nombre: string,
    public ram: string,
    public procesador: string
  ) {}

  abstract detalles(): string;
}
