import { Component, forwardRef, Input } from '@angular/core';
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
  NG_VALIDATORS,
  Validator,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';

interface NamePair {
  firstName: string;
  lastName: string;
}

@Component({
  selector: 'app-name-fields',
  templateUrl: './name-fields.component.html',
  styleUrls: ['./name-fields.component.css'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => NameFieldsComponent),
      multi: true,
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => NameFieldsComponent),
      multi: true,
    },
  ],
})
export class NameFieldsComponent implements ControlValueAccessor, Validator {
  @Input() minLen = 0;
  @Input() maxLen = 1000;

  firstName = '';
  lastName = '';
  private _disabled = false;

  private onChange: (v: NamePair | null) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(obj: NamePair | null): void {
    if (obj) {
      this.firstName = obj.firstName ?? '';
      this.lastName = obj.lastName ?? '';
    } else {
      this.firstName = '';
      this.lastName = '';
    }
  }

  registerOnChange(fn: (v: NamePair | null) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState?(_isDisabled: boolean): void { this._disabled = !!_isDisabled; }

  update() {
    this.onChange({ firstName: this.firstName, lastName: this.lastName });
  }

  validate(_control: AbstractControl): ValidationErrors | null {
    void _control;
    const combined = `${this.firstName || ''}${this.lastName || ''}`.replace(/\s+/g, '');
    if (combined.length < this.minLen) return { minLen: true };
    if (combined.length > this.maxLen) return { maxLen: true };
    return null;
  }
}
