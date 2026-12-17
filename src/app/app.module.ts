import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptModule } from '@nativescript/angular'
import { NativeScriptUISideDrawerModule } from 'nativescript-ui-sidedrawer/angular'
import { StoreModule } from '@ngrx/store'

import { AppRoutingModule } from './app-routing.module'
import { AppComponent } from './app.component'
import { VehiculosService } from './services/vehiculos.service'
import { vehiculosReducer } from './store/vehiculos.reducer'

@NgModule({
  bootstrap: [AppComponent],
  imports: [
    AppRoutingModule,
    NativeScriptModule,
    NativeScriptUISideDrawerModule,
    StoreModule.forRoot({
      vehiculos: vehiculosReducer
    })
  ],
  declarations: [AppComponent],
  providers: [VehiculosService],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppModule {}
