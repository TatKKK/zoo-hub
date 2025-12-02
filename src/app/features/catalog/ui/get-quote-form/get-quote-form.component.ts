import { Component, inject } from '@angular/core';


import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormArray, FormControl } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { Message } from 'primeng/message';
import { SelectModule } from 'primeng/select';
import { CheckboxModule } from 'primeng/checkbox';


@Component({
  selector: 'app-get-quote-form',
  imports: [ButtonModule, ReactiveFormsModule, CommonModule, InputTextModule, Message, SelectModule],
  templateUrl: './get-quote-form.component.html',
  styleUrl: './get-quote-form.component.css',
})
export class GetQuoteFormComponent {
  private fb = inject(FormBuilder);

  form!: FormGroup;
  submitted = false;
  loading = false;

  // ---------------------------
  // Dropdown Options
  // ---------------------------

  businessTypes = [
    { label: 'Pet shop', value: 'pet-shop' },
    { label: 'Vet clinic', value: 'vet-clinic' },
    { label: 'Distributor / Wholesaler', value: 'distributor' },
    { label: 'Online store', value: 'online-store' },
    { label: 'Grooming salon', value: 'grooming-salon' },
    { label: 'Breeder', value: 'breeder' },
    { label: 'Other', value: 'other' }
  ];

  countries = [
    { name: 'Georgia', code: 'GE' },
    { name: 'Armenia', code: 'AM' },
    { name: 'Azerbaijan', code: 'AZ' },
    { name: 'Turkey', code: 'TR' },
    { name: 'United States', code: 'US' },
    { name: 'United Kingdom', code: 'UK' },
    { name: 'United Arab Emirates', code: 'AE' },
    { name: 'Germany', code: 'DE' },
  ];

  productOptions = [
    { label: 'Dog food', value: 'dog-food' },
    { label: 'Cat food', value: 'cat-food' },
    { label: 'Treats', value: 'treats' },
    { label: 'Supplements', value: 'supplements' },
    { label: 'Accessories', value: 'accessories' },
    { label: 'Grooming products', value: 'grooming' },
  ];

  volumeOptions = [
    { label: 'Under 50 kg / month', value: 'under-50' },
    { label: '50–200 kg / month', value: '50-200' },
    { label: '200–500 kg / month', value: '200-500' },
    { label: '500+ kg / month', value: '500-plus' },
    { label: 'Not sure yet', value: 'unsure' }
  ];

  // ---------------------------
  // Init
  // ---------------------------
  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      companyName: ['', Validators.required],
      phone: ['', Validators.required],

      businessType: ['', Validators.required],
      country: ['', Validators.required],

      productInterestArray: this.fb.array([], Validators.required),
      orderVolume: [''],

      message: ['']
    });
  }

  // ---------------------------
  // Helpers
  // ---------------------------
  get productInterest() {
  return this.form.get('productInterestArray') as FormArray;
}

onCheckboxChange(event: any, value: string) {
  if (event.checked) {
    this.productInterest.push(new FormControl(value));
  } else {
    const index = this.productInterest.controls.findIndex(c => c.value === value);
    this.productInterest.removeAt(index);
  }
}

isSelected(value: string): boolean {
  return this.productInterest.value.includes(value);
}

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  toggleProductSelection(value: string) {
    const arr = this.productInterest;
    if (arr.value.includes(value)) {
      const idx = arr.value.indexOf(value);
      arr.removeAt(idx);
    } else {
      arr.push(this.fb.control(value));
    }
  }

  // ---------------------------
  // Submit
  // ---------------------------
  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    // simulate API
    setTimeout(() => {
      this.loading = false;
      this.submitted = true;
      this.form.reset();
    }, 1500);
  }}

