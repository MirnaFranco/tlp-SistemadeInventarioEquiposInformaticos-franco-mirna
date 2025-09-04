import { EquipoBase } from "./EquipoBase";
import { Notebook } from "./Notebook";
import { Desktop } from "./Desktop";
import { Servidor } from "./Servidor";

export class EquipoFactory {
  crearEquipo(
    tipo: "Notebook" | "Desktop" | "Servidor",
    nombre: string,
    ram: string,
    procesador: string
  ): EquipoBase {
    switch (tipo) {
      case "Notebook":
        return new Notebook(nombre, ram, procesador);
      case "Desktop":
        return new Desktop(nombre, ram, procesador);
      case "Servidor":
        return new Servidor(nombre, ram, procesador);
      default:
        throw new Error("Tipo de equipo no soportado");
    }
  }
}
