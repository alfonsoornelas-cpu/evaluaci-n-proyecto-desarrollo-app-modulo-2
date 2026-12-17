import { createAction, props } from '@ngrx/store'

export const cargarVehiculosExito = createAction(
  '[Vehiculos] Cargar vehículos éxito',
  props<{ vehiculos: any[] }>()
)

export const marcarFavorito = createAction(
  '[Vehiculos] Marcar favorito',
  props<{ vehiculo: any }>()
)

export const leerAhora = createAction(
  '[Vehiculos] Leer ahora',
  props<{ vehiculo: any }>()
)
