import { NgModule } from '@angular/core'
import { Routes, RouterModule } from '@angular/router'

import { VehiculosComponent } from './vehiculos.component'
import { VehiculoDetalleComponent } from './vehiculo-detalle/vehiculo-detalle.component'

const routes: Routes = [
  {
    path: '',
    component: VehiculosComponent
  },
  {
    path: 'detalle/:placa',
    component: VehiculoDetalleComponent
  }
]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class VehiculosRoutingModule {}
