# COCESNA - Control de Vehículos

Aplicación móvil desarrollada con NativeScript y Angular como proyecto académico de desarrollo de aplicaciones móviles.

## Descripción

La aplicación incorpora un módulo de Control de Vehículos integrado al menú lateral de navegación. El módulo permite visualizar un listado de vehículos y demuestra el uso de componentes, módulos, routing, servicios mediante Dependency Injection y características específicas de plataforma.

## Funcionalidades

- Navegación mediante Side Drawer.
- Módulo de Control de Vehículos.
- Listado de vehículos utilizando `ngFor`.
- Servicio Angular para el módulo de vehículos mediante Dependency Injection.
- Navegación de retorno al inicio.
- Segundo componente para detalle de vehículo.
- Estilos específicos para Android e iOS.
- Detección de la plataforma Android desde TypeScript.

## Tecnologías

- NativeScript
- Angular
- TypeScript
- Android
- Sass

## Estructura principal

```text
src/app/
├── services/
│   └── vehiculos.service.ts
├── vehiculos/
│   ├── vehiculos.component.ts
│   ├── vehiculos.component.html
│   ├── vehiculos.module.ts
│   ├── vehiculos-routing.module.ts
│   └── vehiculo-detalle/
│       ├── vehiculo-detalle.component.ts
│       └── vehiculo-detalle.component.html
└── ...
Ejecución

## Instalar las dependencias:
npm install
## Ejecutar en ANDROID:
ns run android
## Proyecto académico

desarrollado como parte del curso de Desarrollo de Aplicaciones Móviles para la UK.
