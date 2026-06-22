import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({

      personal: this.fb.group({
        firstName: ['', [Validators.required, Validators.minLength(2)]],
        lastName:  ['', [Validators.required, Validators.minLength(2)]],
        email:     ['', [Validators.required, Validators.email]],
        phone:     ['', [Validators.required, this.phoneValidator]]
      }),

      education: this.fb.group({
        university: ['', Validators.required],
        major:      ['', Validators.required],
        year:       ['', [Validators.required, Validators.min(1950), Validators.max(2025)]]
      }),

      experiences: this.fb.array([this.createExperience()]),

      skills: this.fb.array([this.createSkill()])

    });
  }

  // Custom validator — telefon: +994XXXXXXXXX formatı
  phoneValidator(control: AbstractControl): ValidationErrors | null {
    const regex = /^\+994\d{9}$/;
    return regex.test(control.value) ? null : { invalidPhone: true };
  }

  // FormArray üçün yeni experience group yarat
  createExperience(): FormGroup {
    return this.fb.group({
      company:  ['', Validators.required],
      position: ['', Validators.required],
      years:    ['', [Validators.required, Validators.min(1), Validators.max(50)]]
    });
  }

  // FormArray üçün yeni skill control yarat
  createSkill(): FormGroup {
    return this.fb.group({
      name: ['', Validators.required]
    });
  }

  // Getter-lər — template-də rahat istifadə üçün
  get personal(): FormGroup {
    return this.form.get('personal') as FormGroup;
  }

  get education(): FormGroup {
    return this.form.get('education') as FormGroup;
  }

  get experiences(): FormArray {
    return this.form.get('experiences') as FormArray;
  }

  get skills(): FormArray {
    return this.form.get('skills') as FormArray;
  }

  // Experience əlavə et
  addExperience(): void {
    this.experiences.push(this.createExperience());
  }

  // Experience sil
  removeExperience(index: number): void {
    if (this.experiences.length > 1) {
      this.experiences.removeAt(index);
    }
  }

  // Skill əlavə et
  addSkill(): void {
    this.skills.push(this.createSkill());
  }

  // Skill sil
  removeSkill(index: number): void {
    if (this.skills.length > 1) {
      this.skills.removeAt(index);
    }
  }

  // Submit
  onSubmit(): void {
    if (this.form.valid) {
      console.log('Form datası:', this.form.value);
    } else {
      this.form.markAllAsTouched();
    }
  }

  // Xəta mesajı helper
  getError(control: AbstractControl | null, field: string): string {
    if (!control || !control.touched) return '';
    if (control.hasError('required')) return 'Bu sahə məcburidir';
    if (control.hasError('minlength')) return `Minimum ${control.getError('minlength').requiredLength} hərf`;
    if (control.hasError('email')) return 'Email düzgün deyil';
    if (control.hasError('invalidPhone')) return 'Format: +994XXXXXXXXX';
    if (control.hasError('min')) return `Minimum dəyər: ${control.getError('min').min}`;
    if (control.hasError('max')) return `Maksimum dəyər: ${control.getError('max').max}`;
    return '';
  }
}