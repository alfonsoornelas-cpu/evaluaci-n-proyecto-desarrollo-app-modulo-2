import { createFeatureSelector, createSelector } from '@ngrx/store'
import { VehiculosState } from './vehiculos.reducer'

export const selectVehiculosState =
  createFeatureSelector<VehiculosState>('vehiculos')

export const selectVehiculos = createSelector(
  selectVehiculosState,
  state => state.vehiculos
)

export const selectFavoritos = createSelector(
  selectVehiculos,
  vehiculos => vehiculos.filter(vehiculo => vehiculo.favorito)
)

export const selectLeyendoAhora = createSelector(
  selectVehiculosState,
  state => state.leyendoAhora
)
