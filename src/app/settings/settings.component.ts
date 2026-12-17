import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'
import { SettingsService } from '../services/settings.service'

@Component({
  standalone: false,
  selector: 'Settings',
  templateUrl: './settings.component.html',
})
export class SettingsComponent implements OnInit {

  usuario = ''
  usuarioSesion = ''

  constructor(
    private settingsService: SettingsService
  ) {}

  ngOnInit(): void {
    this.usuario = this.settingsService.obtenerUsuario()
    this.usuarioSesion = this.settingsService.obtenerUsuarioSesion()
  }

  guardarUsuario(): void {
    this.settingsService.guardarUsuario(this.usuario)
    this.usuarioSesion = this.settingsService.obtenerUsuarioSesion()
  }

  guardarSesion(): void {
    this.settingsService.guardarUsuarioSesion(this.usuario)
    this.usuarioSesion = this.settingsService.obtenerUsuarioSesion()
  }

  limpiarUsuario(): void {
    this.settingsService.eliminarUsuario()
    this.usuario = ''
    this.usuarioSesion = ''
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
