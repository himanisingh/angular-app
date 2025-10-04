import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SharedDataService } from '../../../services/shared-data.service';

@Component({
  selector: 'app-reactive-forms',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './reactive-forms.component.html',
  styleUrl: './reactive-forms.component.css',
})
export class ReactiveFormsComponent {
  profileForm = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
  });
  @Output() formData = new EventEmitter<any>();

  constructor(private sharedDataService: SharedDataService) {}

  handleSubmit() {
    if( this.profileForm.valid ) {
      console.log(this.profileForm.value);
      this.sharedDataService.updateFormData(this.profileForm.value);
    } else {
      this.profileForm.markAllAsTouched(); // show errors on submit
    }
  }

  updateProfile() {
    this.profileForm.patchValue({ name: 'Jane Doe' });
  }

  get name() {
    return this.profileForm.get('name');
  }

  get email() {
    return this.profileForm.get('email');
  }
}
