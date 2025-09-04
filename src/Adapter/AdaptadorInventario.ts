import { InventarioViejo } from "./InventarioViejo";

// Adaptador para transformar la interfaz del inventario viejo
export class AdaptadorInventario {
  constructor(private inventarioViejo: InventarioViejo) {}

  public agregarEquipo(nombre: string, tipo: string, estado: string) {
    this.inventarioViejo.agregarItem({ nombre, tipo, estado });
  }

  public listarEquipos() {
    return this.inventarioViejo.obtenerItems();
  }
}

