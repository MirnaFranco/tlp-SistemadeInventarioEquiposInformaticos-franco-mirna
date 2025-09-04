// Clase antigua de inventario
export class InventarioViejo {
  private items: { nombre: string; tipo: string; estado: string }[] = [];

  public agregarItem(item: { nombre: string; tipo: string; estado: string }) {
    this.items.push(item);
  }

  public obtenerItems() {
    return this.items;
  }
}
