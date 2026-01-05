import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-medical-tourism',
  imports: [CommonModule],
  templateUrl: './medical-tourism.component.html',
  styleUrl: './medical-tourism.component.css'
})
export class MedicalTourismComponent {
  activeStep: number = 1;

  setActiveStep(step: number) {
    this.activeStep = step;
  }
}
