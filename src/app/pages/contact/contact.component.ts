import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    type: 'general',
    subject: '',
    message: ''
  };
  submitted = false;
  error = '';

  onSubmit() {
    this.submitted = true;
    console.log('Form Submitted', this.formData);
  }
}
