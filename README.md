# Sistema de Inventario de Equipos Informáticos

Este proyecto es un ejemplo práctico de patrones de diseño en **TypeScript**, aplicados a un sistema de inventario de equipos informáticos.  
Se implementan los siguientes patrones:

- **Singleton**: para gestionar un inventario único.  
- **Factory Method**: para crear diferentes tipos de equipos.  
- **Observer**: para notificar a un departamento de soporte cuando cambia el estado de un equipo.  
- **Adapter**: para integrar una clase de inventario antigua con la nueva interfaz.



##  Estructura de carpetas

src/
├── singleton/
│ └── Inventario.ts
├── factory/
│ ├── EquipoBase.ts
│ ├── Notebook.ts
│ ├── Desktop.ts
│ ├── Servidor.ts
│ └── EquipoFactory.ts
├── observer/
│ ├── Observador.ts
│ ├── Soporte.ts
│ └── EquipoObserver.ts
├── adapter/
│ ├── InventarioViejo.ts
│ └── AdaptadorInventario.ts
└── index.ts




## 💻 Instalación y ejecución

1. Clonar el repositorio:

git clone https://github.com/MirnaFranco/tlp-SistemadeInventarioEquiposInformaticos-franco-mirna.git
cd tp-desing-patterns-franco-mirna

2. Instalar dependencias:

npm install

3. Ejecutar el proyecto con Vite:
npm run dev

4. Abrir en el navegador:
http://localhost:5173/

## Tecnologías usadas

TypeScript

Node.js

Vite (para desarrollo en navegador)

