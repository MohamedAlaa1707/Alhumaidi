import { Directive, forwardRef } from '@angular/core';
import {
  AbstractControl,
  NG_VALIDATORS,
  ValidationErrors,
  Validator
} from '@angular/forms';
import { isValidSaudiPhone } from '../../core/validators/saudi-phone.validator';

@Directive({
  selector: '[ngModel][appSaudiPhone]',
  standalone: true,
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => SaudiPhoneValidatorDirective),
      multi: true
    }
  ]
})
export class SaudiPhoneValidatorDirective implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    const value = control.value;

    if (!value) {
      return null;
    }

    return isValidSaudiPhone(value) ? null : { saudiPhone: true };
  }
}
