import { Inventario } from "./Singleton/Inventario";
import { EquipoFactory } from "./Factory/EquipoFactory";
import { Soporte } from "./Observer/Soporte";
import { EquipoObserver } from "./Observer/EquipoObserver";
import { InventarioViejo } from "./Adapter/InventarioViejo";
import { AdaptadorInventario } from "./Adapter/AdaptadorInventario";

// --- Singleton ---
const inventario = Inventario.obtenerInstancia();
inventario.agregarEquipo("Notebook HP", "Portátil", "disponible");
console.log("Singleton:", inventario.listarEquipos());

// --- Factory Method ---
const factory = new EquipoFactory();
const notebook = factory.crearEquipo("Notebook", "Dell XPS", "16GB", "i7");
console.log("Factory Method:", notebook.detalles());

const desktop = factory.crearEquipo("Desktop", "HP ProDesk", "32GB", "i9");
console.log(desktop.detalles());

const servidor = factory.crearEquipo("Servidor", "Dell PowerEdge", "64GB", "Xeon");
console.log(servidor.detalles());

// --- Observer ---
const soporte = new Soporte();
const equipo = new EquipoObserver("Notebook HP", "Portátil", "disponible");
equipo.agregarObservador(soporte);
equipo.cambiarEstado("en reparación");

// --- Adapter ---
const inventarioViejo = new InventarioViejo();
const adaptador = new AdaptadorInventario(inventarioViejo);
adaptador.agregarEquipo("Servidor Dell", "Servidor", "disponible");
console.log("Adapter:", adaptador.listarEquipos());
