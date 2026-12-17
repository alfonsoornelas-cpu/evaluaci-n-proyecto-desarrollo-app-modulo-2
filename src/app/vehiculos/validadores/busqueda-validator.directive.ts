import { Directive } from '@angular/core'
import {
  AbstractControl,
  NG_VALIDATORS,
  ValidationErrors,
  Validator
} from '@angular/forms'

@Directive({
  standalone: false,
  selector: '[busquedaValidator]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: BusquedaValidatorDirective,
      multi: true
    }
  ]
})


export class BusquedaValidatorDirective implements Validator {

  validate(control: AbstractControl): ValidationErrors | null {

    const valor = control.value

    if (!valor || valor.length === 0) {
      return null
    }

    if (valor.length < 3) {
      return {
        busquedaInvalida: true
      }
    }

    return null
  }
}