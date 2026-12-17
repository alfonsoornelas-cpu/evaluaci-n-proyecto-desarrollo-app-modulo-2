import { BusquedaValidatorDirective } from './validadores/busqueda-validator.directive'
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import {
  NativeScriptCommonModule,
  NativeScriptFormsModule,
  registerElement
} from '@nativescript/angular'

import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh'

import { VehiculosRoutingModule } from './vehiculos-routing.module'
import { VehiculosComponent } from './vehiculos.component'
import { VehiculoDetalleComponent } from './vehiculo-detalle/vehiculo-detalle.component'

registerElement('PullToRefresh', () => PullToRefresh)

@NgModule({
 declarations: [
  VehiculosComponent,
  VehiculoDetalleComponent,
  BusquedaValidatorDirective
],
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule,
    VehiculosRoutingModule
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class VehiculosModule {}