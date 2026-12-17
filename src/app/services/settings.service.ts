import { Injectable } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'

@Injectable({
  providedIn: 'root'
})
export class SettingsService {

  private readonly usuarioKey = 'usuario'
  private sessionUsuario = ''

  guardarUsuario(usuario: string): void {
    const valor = usuario.trim()

    ApplicationSettings.setString(this.usuarioKey, valor)
    this.sessionUsuario = valor
  }

  obtenerUsuario(): string {
    return ApplicationSettings.getString(this.usuarioKey, '')
  }

  guardarUsuarioSesion(usuario: string): void {
    this.sessionUsuario = usuario.trim()
  }

  obtenerUsuarioSesion(): string {
    return this.sessionUsuario
  }

  eliminarUsuario(): void {
    ApplicationSettings.remove(this.usuarioKey)
    this.sessionUsuario = ''
  }
}
