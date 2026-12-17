import { Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { ActivatedRoute } from '@angular/router'

@Component({
  standalone: false,
  selector: 'vehiculo-detalle',
  templateUrl: './vehiculo-detalle.component.html'
})
export class VehiculoDetalleComponent {

  placa = ''

  constructor(
    private route: ActivatedRoute,
    private routerExtensions: RouterExtensions
  ) {
    this.placa = this.route.snapshot.params['placa']
  }

  volverVehiculos() {
    this.routerExtensions.back()
  }
}