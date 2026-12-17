import { Component, OnInit } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Page, Utils, Dialogs } from '@nativescript/core'
import { Store } from '@ngrx/store'
import { VehiculosService } from '../services/vehiculos.service'
import {
  cargarVehiculosExito,
  marcarFavorito,
  leerAhora
} from '../store/vehiculos.actions'
import {
  selectFavoritos,
  selectLeyendoAhora,
  selectVehiculos
} from '../store/vehiculos.selectors'

@Component({
  standalone: false,
  selector: 'vehiculos',
  templateUrl: './vehiculos.component.html'
})
export class VehiculosComponent implements OnInit {

  titulo = 'Control de Vehículos'
  mensajePlataforma = ''
  textoBusqueda = ''

  vehiculos: any[] = []
  vehiculosFavoritos: any[] = []
  leyendoAhora: any | null = null

  mensajeServicio: string

  constructor(
    private vehiculosService: VehiculosService,
    private routerExtensions: RouterExtensions,
    private page: Page,
    private store: Store
  ) {
    this.mensajeServicio = this.vehiculosService.obtenerMensaje()

    if (this.page.android) {
      this.mensajePlataforma = 'Aplicación ejecutándose en Android'
    }

    this.store.select(selectVehiculos).subscribe(vehiculos => {
      this.vehiculos = vehiculos
    })

    this.store.select(selectFavoritos).subscribe(favoritos => {
      this.vehiculosFavoritos = favoritos
    })

    this.store.select(selectLeyendoAhora).subscribe(vehiculo => {
      this.leyendoAhora = vehiculo
    })
  }

  ngOnInit() {
    this.cargarVehiculos()
  }

  cargarVehiculos() {
    this.vehiculosService.obtenerVehiculos()
      .then((resultado) => {
        this.store.dispatch(
          cargarVehiculosExito({ vehiculos: resultado })
        )
      })
      .catch((error) => {
        console.log('Error consultando vehiculos:', error)
      })
  }

  verDetalle(vehiculo: any) {
    this.routerExtensions.navigate([
      '/vehiculos/detalle',
      vehiculo.placa
    ])
  }

  cambiarEstado(vehiculo: any) {
    Dialogs.action({
      title: 'Cambiar estado',
      message: 'Seleccione el nuevo estado:',
      cancelButtonText: 'Cancelar',
      actions: [
        'Disponible',
        'En uso',
        'Mantenimiento'
      ],
      cancelable: true
    }).then((resultado) => {

      if (
        resultado === 'Disponible' ||
        resultado === 'En uso' ||
        resultado === 'Mantenimiento'
      ) {
        const actualizado = {
          ...vehiculo,
          estado: resultado
        }

        const nuevosVehiculos = this.vehiculos.map(item =>
          item.placa === actualizado.placa
            ? actualizado
            : item
        )

        this.store.dispatch(
          cargarVehiculosExito({ vehiculos: nuevosVehiculos })
        )
      }
    })
  }

  marcarFavorito(vehiculo: any) {
    this.store.dispatch(
      marcarFavorito({ vehiculo })
    )

    const context = Utils.android.getApplicationContext()

    android.widget.Toast
      .makeText(
        context,
        vehiculo.favorito
          ? 'Vehículo marcado como favorito'
          : 'Vehículo marcado como favorito',
        android.widget.Toast.LENGTH_SHORT
      )
      .show()
  }

  leerAhora(vehiculo: any) {
    this.store.dispatch(
      leerAhora({ vehiculo })
    )
  }

  animarBoton(args: any) {
    const boton = args.object as any

    boton.animate({
      scale: { x: 1.15, y: 1.15 },
      duration: 100
    }).then(() => {
      return boton.animate({
        scale: { x: 1, y: 1 },
        duration: 100
      })
    })
  }

  onPullRefresh(args: any) {
    const pullRefresh = args.object

    const nuevoVehiculo = {
      placa: 'MI-' + Math.floor(1000 + Math.random() * 9000),
      tipo: 'Pickup',
      estado: 'Disponible',
      favorito: false
    }

    const nuevosVehiculos = [
      nuevoVehiculo,
      ...this.vehiculos
    ]

    this.store.dispatch(
      cargarVehiculosExito({ vehiculos: nuevosVehiculos })
    )

    const context = Utils.android.getApplicationContext()

    android.widget.Toast
      .makeText(
        context,
        'Vehículo ' + nuevoVehiculo.placa + ' agregado',
        android.widget.Toast.LENGTH_SHORT
      )
      .show()

    pullRefresh.refreshing = false
  }

  get vehiculosFiltrados() {
    const texto = this.textoBusqueda.toLowerCase().trim()

    if (!texto) {
      return this.vehiculos
    }

    return this.vehiculos.filter(vehiculo =>
      vehiculo.placa.toLowerCase().includes(texto) ||
      vehiculo.tipo.toLowerCase().includes(texto) ||
      vehiculo.estado.toLowerCase().includes(texto)
    )
  }

  volverInicio() {
    this.routerExtensions.navigate(['/home'])
  }
}
