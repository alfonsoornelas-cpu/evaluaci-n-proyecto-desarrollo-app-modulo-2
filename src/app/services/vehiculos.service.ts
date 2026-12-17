import { Injectable } from '@angular/core'
import { Http } from '@nativescript/core'
import appSettings from '../appsettings.json'

@Injectable({
  providedIn: 'root'
})
export class VehiculosService {

  private apiUrl = appSettings.apiUrl

  constructor() {}

  obtenerMensaje(): string {
    return 'Servicio de vehiculos activo'
  }

  obtenerVehiculos(): Promise<any[]> {
    return Http.getJSON<any[]>(
      `${this.apiUrl}/vehiculos`
    )
  }
}
