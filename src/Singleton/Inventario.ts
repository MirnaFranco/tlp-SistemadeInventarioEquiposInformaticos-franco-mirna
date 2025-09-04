type EstadoEquipo = "disponible" | "en reparación" | "asignado";

interface Equipo {
  nombre: string;
  tipo: string;
  estado: EstadoEquipo;
}

export class Inventario {
  private static instancia: Inventario;
  private equipos: Equipo[] = [];

  private constructor() {} // Constructor privado

  public static obtenerInstancia(): Inventario {
    if (!Inventario.instancia) {
      Inventario.instancia = new Inventario();
    }
    return Inventario.instancia;
  }

  public agregarEquipo(nombre: string, tipo: string, estado: EstadoEquipo) {
    this.equipos.push({ nombre, tipo, estado });
  }

  public listarEquipos(): Equipo[] {
    return this.equipos;
  }
}

