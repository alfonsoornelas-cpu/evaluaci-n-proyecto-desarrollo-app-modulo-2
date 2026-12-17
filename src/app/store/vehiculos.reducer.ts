import { createReducer, on } from '@ngrx/store'
import {
  cargarVehiculosExito,
  marcarFavorito,
  leerAhora
} from './vehiculos.actions'

export interface VehiculosState {
  vehiculos: any[]
  leyendoAhora: any | null
}

export const initialState: VehiculosState = {
  vehiculos: [],
  leyendoAhora: null
}

export const vehiculosReducer = createReducer(
  initialState,

  on(
    cargarVehiculosExito,
    (state, { vehiculos }) => ({
      ...state,
      vehiculos
    })
  ),

  on(
    marcarFavorito,
    (state, { vehiculo }) => ({
      ...state,
      vehiculos: state.vehiculos.map(item =>
        item.placa === vehiculo.placa
          ? { ...item, favorito: !item.favorito }
          : item
      )
    })
  ),

  on(
    leerAhora,
    (state, { vehiculo }) => ({
      ...state,
      leyendoAhora: vehiculo
    })
  )
)
